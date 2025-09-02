from fastapi import APIRouter, HTTPException, File, UploadFile, Form
from typing import List, Dict, Any
from app.models.schemas import CVRecommendationRequest, CVRecommendationResponse
from app.services.cosine_reranker import CosineReranker
from app.services.bge_reranker import BGEReranker
from app.services.cohere_reranker import CohereReranker
from processing.processing import DataProcessing
import os
from dotenv import load_dotenv
import tempfile
import shutil
import copy
import hashlib

# Load environment variables from .env file
load_dotenv()

router = APIRouter()

@router.post("/recommendations", response_model=List[CVRecommendationResponse])
async def get_cv_recommendations(
    job_description: str = Form(...),
    cv_files: List[UploadFile] = File(..., description="Multiple CV files can be uploaded")
):
    # Initialize rerankers
    rerankers = {
        'Cosine Similarity': CosineReranker(),
        'BGE Reranker': BGEReranker(),
    }

    # Add Cohere Reranker if API key is available
    try:
        cohere_api_key = os.getenv('COHERE_API_KEY')
        print(f"COHERE_API_KEY: {cohere_api_key}")
        if cohere_api_key:
            cohere_reranker = CohereReranker(cohere_api_key)
            rerankers['Cohere Reranker'] = cohere_reranker
        else:
            print("COHERE_API_KEY environment variable not set")
    except Exception as e:
        print(f"Cohere Reranker not initialized: {e}")

    # Log the number of received files
    print(f"Processing {len(cv_files)} CV files: {[f.filename for f in cv_files]}")
    
    # Process uploaded CV files
    cv_list = await process_uploaded_files(cv_files)
    print(f"Successfully processed {len(cv_list)} CVs")

    if not cv_list:
        raise HTTPException(status_code=404, detail="No CVs were processed. Check the uploaded files.")

    # Add a unique ID to each CV for tracking between rerankers
    # Also add filename to identify if we have duplicate files
    for i, cv in enumerate(cv_list):
        # Use the filename as part of the ID to avoid duplicates
        filename = cv_files[i].filename if i < len(cv_files) else f"file_{i}"
        
        # Generate a consistent ID that's truly unique for each file
        file_unique_id = f"{i}_{filename}"
        
        # Use email if available, plus the unique file ID
        if cv.get('email'):
            cv_id = f"{cv['email']}_{file_unique_id}"
        else:
            # Create a hash from CV content plus unique file ID
            content_str = str(cv.get('skills', [''])[0:3]) + str(cv.get('experiences', [''])[0:2])
            cv_id = f"cv_{hashlib.md5(content_str.encode()).hexdigest()[:8]}_{file_unique_id}"
        
        # Add the ID to the CV data
        cv['cv_id'] = cv_id
        
        # Ensure email exists (for consistent results processing)
        if not cv.get('email'):
            cv['email'] = f"cv_{i}@example.com"

    # Define custom ranking weights
    custom_weights = {
        "relevance": 0.5,
        "skills": 0.3,
        "experience": 0.2,
        "education": 0.1
    }

    # Track unique CVs to avoid duplicates in final results - using filename-based uniqueness
    processed_cv_ids = set()
    final_results = []

    # Get initial ranking with cosine similarity
    try:
        print("Getting initial cosine similarity ranking...")
        initial_results = rerankers['Cosine Similarity'].rank_cvs(job_description, cv_list)
        print(f"Got {len(initial_results)} initial results")
        
        # Store results by ID
        for result in initial_results:
            cv_data = result['cv_data']
            cv_id = cv_data.get('cv_id')
            
            # Skip if already processed
            if cv_id in processed_cv_ids:
                print(f"Skipping duplicate CV ID: {cv_id}")
                continue
                
            processed_cv_ids.add(cv_id)
            
            # Create the final result with proper structure
            final_result = {
                'cv_data': cv_data,
                'similarity_score': result.get('similarity_score', 0),
                'initial_score': result.get('similarity_score', 0),
                'rerank_score': None,
                'combined_score': None,
                'cv_text': result.get('cv_text', '')
            }
            
            final_results.append(final_result)
            
        print(f"Initial ranking completed with {len(final_results)} unique results")
        
        # Apply reranking if available
        if 'BGE Reranker' in rerankers:
            print("Applying BGE reranking...")
            
            try:
                # Get reranking scores
                reranked_results = rerankers['BGE Reranker'].rerank_results(job_description, initial_results)
                
                # Update rerank scores in our final results
                for reranked in reranked_results:
                    cv_id = reranked['cv_data'].get('cv_id')
                    
                    # Find matching result
                    for result in final_results:
                        if result['cv_data'].get('cv_id') == cv_id:
                            result['rerank_score'] = reranked.get('similarity_score') or reranked.get('rerank_score')
                            break
            except Exception as e:
                print(f"Error during BGE reranking: {e}")
        
        # Calculate combined scores
        for result in final_results:
            # Set rerank_score to similarity_score if it's None
            if result['rerank_score'] is None:
                result['rerank_score'] = result['similarity_score']
                
            # Calculate the combined score using our weights
            result['combined_score'] = calculate_combined_score(result, custom_weights, result['rerank_score'])
            
    except Exception as e:
        print(f"Error during ranking process: {e}")
        raise HTTPException(status_code=500, detail=f"Error ranking CVs: {str(e)}")

    # Sort by combined_score
    final_results.sort(key=lambda x: x.get('combined_score', 0), reverse=True)
    
    # Debug print before final filtering
    print(f"Before duplicate removal: {len(final_results)} results")
    
    # Each uploaded file should remain in the results, so we use the filename in our uniqueness check
    unique_results = []
    seen_filenames = set()
    
    for result in final_results:
        # Extract the filename from the cv_id
        cv_id = result['cv_data'].get('cv_id', '')
        if '_' in cv_id:
            filename_part = cv_id.split('_', 1)[1]
        else:
            filename_part = cv_id
            
        if filename_part not in seen_filenames:
            seen_filenames.add(filename_part)
            unique_results.append(result)
    
    print(f"After duplicate removal: {len(unique_results)} results")
    return unique_results

def calculate_combined_score(result, custom_weights, relevance_score):
    """Calculate a combined score using the weighted components."""
    # Extract components from CV data for scoring
    cv_data = result['cv_data']
    
    skills_score = 0
    if cv_data.get('skills'):
        skills_count = len(cv_data['skills'])
        skills_score = min(1.0, skills_count / 10) * custom_weights['skills']
        
    experience_score = 0
    if cv_data.get('experiences'):
        exp_count = len(cv_data['experiences'])
        experience_score = min(1.0, exp_count / 5) * custom_weights['experience']
        
    education_score = 0
    if cv_data.get('education'):
        edu_count = len(cv_data['education'])
        education_score = min(1.0, edu_count / 3) * custom_weights['education']
    
    # Calculate combined score using relevance and all component scores
    return (
        relevance_score * custom_weights['relevance'] + 
        skills_score + 
        experience_score + 
        education_score
    )

async def process_uploaded_files(files: List[UploadFile]):
    cv_list = []
    
    # Create a temporary directory to store uploaded files
    with tempfile.TemporaryDirectory() as temp_dir:
        for i, file in enumerate(files):
            if file.filename.endswith('.pdf'):
                # Save the uploaded file to the temporary directory
                unique_filename = f"{i}_{file.filename}"  # Ensure unique filenames
                temp_file_path = os.path.join(temp_dir, unique_filename)
                
                try:
                    # Save uploaded file to disk
                    with open(temp_file_path, "wb") as buffer:
                        content = await file.read()
                        buffer.write(content)
                    
                    # Process the CV using DataProcessing
                    processor = DataProcessing(temp_file_path)
                    cv_data = processor.process_cv()
                    
                    # Ensure all CVs have unique identifiers - add filename as metadata
                    cv_data['_filename'] = file.filename
                    cv_data['_file_index'] = i
                    
                    cv_list.append(cv_data)
                    print(f"Successfully processed file {i+1}: {file.filename}")
                except Exception as e:
                    print(f"Error processing {file.filename}: {str(e)}")
                finally:
                    # Reset file pointer for potential reuse
                    await file.seek(0)
    
    return cv_list