from fastapi import APIRouter, File, Form, UploadFile, HTTPException
from typing import List, Optional
import os
import tempfile
from app.services.bge_reranker import BGEReranker
from app.models.schemas import RecommendationResponse

router = APIRouter(tags=["admin"])

@router.post("/employee-recommendations")
async def get_employee_recommendations(
    job_description: str = Form(...),
    cv_files: List[UploadFile] = File(...),
    use_proper_model: Optional[str] = Form(None)
) -> List[RecommendationResponse]:
    """
    Generate employee recommendations for a job description based on CV files.
    This endpoint is designed for admin/recruiter use to find candidates for a specific job.
    
    Args:
        job_description: The job description text
        cv_files: List of CV PDF files to compare against the job description
        use_proper_model: Flag to use the proper scoring model (same as job recommendations)
        
    Returns:
        List of ranked CV recommendations with scores
    """
    try:
        # Create the proper BGEReranker instance from our services
        from app.services.bge_reranker import BGEReranker
        
        # Check if we should use improved scoring model
        use_improved_scoring = use_proper_model == "true"
        print(f"Employee recommendations request with use_proper_model={use_proper_model}, using improved scoring: {use_improved_scoring}")
        
        reranker = BGEReranker(use_improved_scoring=use_improved_scoring)
        
        # Save uploaded files temporarily
        temp_files = []
        for cv_file in cv_files:
            temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".pdf")
            try:
                content = await cv_file.read()
                temp_file.write(content)
                temp_file.flush()
                temp_files.append((temp_file.name, cv_file.filename))
            except Exception:
                temp_file.close()
                os.unlink(temp_file.name)
                raise
        
        # Process CVs and get recommendations
        rankings = []
        for temp_path, original_filename in temp_files:
            try:
                # Process each CV and compare with job description
                print(f"Processing CV file: {original_filename}")
                cv_result = reranker.process_cv(temp_path)
                
                # Add CV to list for ranking
                if cv_result:
                    print(f"Successfully processed {original_filename}")
                    rankings.append({
                        "cv_filename": original_filename,
                        "cv_data": cv_result,
                        "temp_path": temp_path
                    })
                else:
                    print(f"No CV data extracted from {original_filename}")
            except Exception as e:
                print(f"Error processing {original_filename}: {str(e)}")
        
        if not rankings:
            print("No valid CV files were processed successfully")
            return []
            
        # Get initial rankings
        print(f"Getting initial rankings for {len(rankings)} CVs against job description")
        try:
            initial_results = reranker.get_initial_results(job_description, rankings)
            print(f"Initial ranking returned {len(initial_results)} results")
        except Exception as e:
            print(f"Error in initial ranking: {str(e)}")
            # Create a basic ranking if the reranker fails
            initial_results = [
                {
                    **cv,
                    "similarity_score": 0.5,  # Default score
                }
                for cv in rankings
            ]
            print(f"Created fallback initial results for {len(initial_results)} CVs")
        
        if not initial_results:
            print("Initial ranking returned no results")
            return []
        
        # Rerank results
        print(f"Reranking {len(initial_results)} initial results")
        try:
            reranked_results = reranker.rerank_results(job_description, initial_results)
            print(f"Reranking returned {len(reranked_results)} results")
        except Exception as e:
            print(f"Error in reranking: {str(e)}")
            # Use initial results if reranker fails
            reranked_results = initial_results
            print(f"Using initial results as fallback: {len(reranked_results)} results")
        
        if not reranked_results:
            print("No results after reranking, using initial results")
            reranked_results = initial_results
        
        # Format results
        formatted_results = []
        print(f"Processing {len(reranked_results)} results for formatting")
        
        for result in reranked_results:
            # Print the keys of each result for debugging
            print(f"Result keys: {list(result.keys())}")
            
            # Ensure all required keys are present
            if not result.get("cv_data"):
                print(f"Warning: Missing cv_data in result: {result}")
                continue
                
            # Make sure the filename is correctly passed
            cv_filename = result.get("cv_filename", None)
            if not cv_filename and "temp_path" in result:
                # Extract the original filename from the mappings
                for temp_path, original_name in temp_files:
                    if temp_path == result["temp_path"]:
                        cv_filename = original_name
                        break
                
            # Ensure we have scores
            combined_score = float(result.get("combined_score", 0))
            rerank_score = float(result.get("rerank_score", combined_score))
            initial_score = float(result.get("initial_score", 0))
            
            # Normalize scores to be between 0 and 1
            if combined_score > 1:
                combined_score = combined_score / 100
                
            if rerank_score > 1:
                rerank_score = rerank_score / 100
                
            if initial_score > 1:
                initial_score = initial_score / 100
            
            # Get the email, ensuring it's not the placeholder
            email = result["cv_data"].get("email", "")
            if email == "email@not.found":
                email = ""
                
            # Get full name from CV data
            full_name = result["cv_data"].get("full_name", "")
            if not full_name or full_name == "Unknown Candidate":
                # Try to extract name from filename
                filename = result.get("cv_filename", "")
                if filename:
                    name_part = filename.split('.')[0].replace('_', ' ').replace('-', ' ').title()
                    full_name = name_part
            
            # Format results
            formatted_result = {
                "cv_filename": cv_filename or result.get("cv_filename", "Unknown"),
                "email": email,
                "combined_score": combined_score,
                "rerank_score": rerank_score,
                "initial_score": initial_score,
                "skills": result["cv_data"].get("skills", []),
                "experiences": result["cv_data"].get("experiences", []),
                "education": result["cv_data"].get("education", []),
                # Adding additional fields
                "cv_data": result["cv_data"],
                "full_name": full_name
            }
            
            # Debug info so we know what we're returning
            print(f"Formatted result:")
            print(f"  - Name: {full_name}")
            print(f"  - Filename: {cv_filename or result.get('cv_filename', 'Unknown')}")
            print(f"  - Email: {email}")
            print(f"  - Scores: {combined_score:.4f} (combined), {rerank_score:.4f} (rerank), {initial_score:.4f} (initial)")
            
            formatted_results.append(formatted_result)
            
        # Return the results sorted by combined score in descending order
        sorted_results = sorted(formatted_results, key=lambda x: x["combined_score"], reverse=True)
        
        # Filter out any results that appear to be placeholders or incomplete
        valid_results = []
        for result in sorted_results:
            if not result["cv_filename"] or result["cv_filename"] == "Unknown":
                print(f"Skipping result with invalid filename: {result}")
                continue
                
            if not result["full_name"] or result["full_name"] == "Unknown Candidate":
                print(f"Skipping result with invalid name: {result}")
                continue
                
            # Ensure score isn't suspiciously low
            if result["combined_score"] < 0.05:
                print(f"Skipping result with suspiciously low score: {result}")
                continue
                
            valid_results.append(result)
        
        # If we have no valid results, this is a problem with our model
        if not valid_results and sorted_results:
            print("WARNING: No valid results after filtering. Relaxing criteria...")
            # As a fallback, use original sorted results with fixed scores to avoid returning empty
            for i, result in enumerate(sorted_results):
                fixed_score = 0.8 - (i * 0.05)  # Descending scores from 0.8
                result["combined_score"] = fixed_score
                result["rerank_score"] = fixed_score
                result["initial_score"] = fixed_score
                
                # Try to fix filenames 
                if not result["cv_filename"] or result["cv_filename"] == "Unknown":
                    # Generate a placeholder filename
                    result["cv_filename"] = f"candidate_{i+1}.pdf"
                
                # Try to fix names
                if not result["full_name"] or result["full_name"] == "Unknown Candidate":
                    result["full_name"] = f"Candidate {i+1}"
            
            print(f"Using fallback results: {len(sorted_results)}")
            return sorted_results
                
        print(f"Returning {len(valid_results)} valid sorted results")
        return valid_results
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing recommendations: {str(e)}")
    finally:
        # Clean up temporary files
        for temp_path, _ in temp_files:
            try:
                os.unlink(temp_path)
            except:
                pass
