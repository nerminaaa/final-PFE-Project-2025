import os
import json
import numpy as np
from typing import List, Dict, Any
from sklearn.metrics.pairwise import cosine_similarity

# Import existing processing and reranking classes
from processing.processing import DataProcessing

class CosineReranker:
    def __init__(self):
        """Initialize the Cosine Similarity Reranker."""
        from sentence_transformers import SentenceTransformer
        self.embedder = SentenceTransformer('all-MiniLM-L6-v2')
    
    def rank_cvs(self, job_description: str, cv_list: List[Dict[str, Any]], top_n: int = 5) -> List[Dict[str, Any]]:
        """
        Rank CVs using cosine similarity between job description and CV texts.
        
        Args:
            job_description (str): Job description text
            cv_list (List[Dict]): List of processed CVs
            top_n (int): Number of top candidates to return
        
        Returns:
            List[Dict]: Ranked CVs with similarity scores
        """
        # Prepare texts
        cv_texts = self._prepare_cv_texts(cv_list)
        
        # Embed job description and CVs
        job_embedding = self.embedder.encode([job_description])[0]
        cv_embeddings = self.embedder.encode(cv_texts)
        
        # Compute cosine similarities
        similarities = cosine_similarity([job_embedding], cv_embeddings)[0]
        
        # Create results with scores
        results = [
            {
                'cv_data': cv,
                'similarity_score': float(score),
                'cv_text': cv_text
            }
            for cv, score, cv_text in zip(cv_list, similarities, cv_texts)
        ]
        
        # Sort by similarity score
        results.sort(key=lambda x: x['similarity_score'], reverse=True)
        
        return results[:top_n]
    
    def _prepare_cv_texts(self, cv_list: List[Dict[str, Any]]) -> List[str]:
        """
        Prepare comprehensive text representation of CVs.
        
        Args:
            cv_list (List[Dict]): List of processed CVs
        
        Returns:
            List[str]: List of comprehensive CV texts
        """
        def extract_cv_text(cv_data: Dict[str, Any]) -> str:
            text_parts = []
            
            # Add email
            if cv_data.get('email'):
                text_parts.append(f"Contact: {cv_data['email']}")
            
            # Add skills
            if cv_data.get('skills'):
                text_parts.append("Skills: " + ", ".join(cv_data['skills']))
            
            # Add experiences
            if cv_data.get('experiences'):
                text_parts.append("Experiences: " + " | ".join(cv_data['experiences']))
            
            # Add education
            if cv_data.get('education'):
                text_parts.append("Education: " + " | ".join(cv_data['education']))
            
            return " ".join(text_parts)
        
        return [extract_cv_text(cv) for cv in cv_list]

def process_cv_directory(directory_path: str) -> List[Dict[str, Any]]:
    """
    Process all PDFs in a directory and return a list of CV data.
    
    Args:
        directory_path (str): Path to directory containing CV PDFs
    
    Returns:
        List[Dict]: List of processed CV data
    """
    cv_list = []
    
    for filename in os.listdir(directory_path):
        if filename.endswith('.pdf'):
            file_path = os.path.join(directory_path, filename)
            try:
                processor = DataProcessing(file_path)
                cv_data = processor.process_cv()
                cv_list.append(cv_data)
                print(f"Processed: {filename}")
            except Exception as e:
                print(f"Error processing {filename}: {str(e)}")
    
    return cv_list

def compare_reranking_methods(job_description: str, cv_directory: str):
    """
    Compare different reranking methods for CV selection.
    
    Args:
        job_description (str): The job description text
        cv_directory (str): Directory containing CV PDFs
    """
    # Process CVs
    cv_list = process_cv_directory(cv_directory)
    
    if not cv_list:
        print("No CVs were processed. Check the directory and file formats.")
        return
    
    # Initialize rerankers
    rerankers = {
        'BGE Reranker': BGEReranker(),
        'Cosine Similarity': CosineReranker(),
    }
    
    # Add Cohere Reranker if API key is available
    try:
        cohere_reranker = CohereReranker(os.getenv('COHERE_API_KEY'))
        rerankers['Cohere Reranker'] = cohere_reranker
    except Exception as e:
        print(f"Cohere Reranker not initialized: {e}")
    
    # Ranking results dictionary
    ranking_results = {}
    
    # Rank and display results for each method
    for method_name, reranker in rerankers.items():
        print(f"\n=== {method_name} Results ===")
        
        # Get ranking results
        if method_name == 'BGE Reranker':
            # BGE Reranker has a specific method for initial results
            initial_results = reranker.get_initial_results(job_description, cv_list)
            results = reranker.rerank_results(job_description, initial_results)
        elif method_name == 'Cohere Reranker':
            initial_results = reranker.get_initial_results(job_description, cv_list)
            results = reranker.rerank_results(job_description, initial_results)
        else:
            # Cosine Similarity uses a different ranking method
            results = reranker.rank_cvs(job_description, cv_list)
        
        # Store results
        ranking_results[method_name] = results
        
        # Display results
        for i, result in enumerate(results, 1):
            print(f"{i}. Email: {result['cv_data']['email']}")
            
            # Display different score types based on reranker
            if method_name == 'BGE Reranker':
                print(f"   Combined Score: {result['combined_score']:.4f}")
            elif method_name == 'Cohere Reranker':
                print(f"   Cohere Score: {result['rerank_score']:.4f}")
            else:
                print(f"   Similarity Score: {result['similarity_score']:.4f}")
    
    # Export comprehensive results
    export_results(job_description, ranking_results)

def export_results(job_description: str, ranking_results: Dict):
    """
    Export ranking results to a JSON file.
    
    Args:
        job_description (str): The job description text
        ranking_results (Dict): Dictionary of results from different reranking methods
    """
    output_data = {
        "job_description": job_description,
        "results": {}
    }
    
    for method, results in ranking_results.items():
        method_results = []
        for result in results:
            method_result = {
                "email": result['cv_data']['email']
            }
            
            # Add different score types based on reranker
            if method == 'BGE Reranker':
                method_result.update({
                    "combined_score": result['combined_score'],
                    "rerank_score": result['rerank_score'],
                    "keyword_scores": result['keyword_scores']
                })
            elif method == 'Cohere Reranker':
                method_result.update({
                    "combined_score": result['combined_score'],
                    "cohere_score": result['rerank_score'],
                    "keyword_scores": result['keyword_scores']
                })
            else:
                method_result["similarity_score"] = result['similarity_score']
            
            method_results.append(method_result)
        
        output_data["results"][method] = method_results
    
    # Write to JSON file
    with open("comprehensive_ranking_results.json", "w") as f:
        json.dump(output_data, f, indent=4)
    
    print("Comprehensive results exported to comprehensive_ranking_results.json")

def main():
    # Example job description
    job_description = """
    Senior Python Developer
    
    Required Skills:
    - Python programming (5+ years experience)
    - Web development (Django, Flask)
    - Database design and implementation (SQL, NoSQL)
    - RESTful API development
    - Git version control
    
    Responsibilities:
    - Design and develop high-quality Python applications
    - Work with cross-functional teams to define, design, and ship new features
    - Optimize applications for maximum speed and scalability
    """
    
    # CV directory path
    cv_directory = "cv"
    
    # Compare reranking methods
    # compare_reranking_methods(job_description, cv_directory)
    cosinereraner = CosineReranker()
    cosinereraner.rank_cvs(job_description, process_cv_directory(cv_directory))

if __name__ == "__main__":
    main()