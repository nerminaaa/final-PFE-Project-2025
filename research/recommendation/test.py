import os
from processing.processing import DataProcessing
from ranking.cv_reranker import CVJobReranker  # Importing the reranker
import json

# Define the directory where CVs are stored
CV_DIRECTORY = "cv"

def main():
    job_description = """
    Senior Machine Learning Engineer
    We are seeking a skilled Machine Learning Engineer with expertise in:
    - Python programming
    - Machine learning model development
    - Data analysis and preprocessing
    - Experience with TensorFlow and scikit-learn

    Responsibilities:
    - Develop and deploy machine learning solutions
    - Create and optimize data processing pipelines
    - Work closely with product and engineering teams

    Requirements:
    - MSc or PhD in Computer Science, Mathematics, or related field
    - 3+ years of experience in machine learning
    """

    # Initialize the ranking system with Cohere API key
    reranker = CVJobReranker(cohere_api_key="YOUR_COHERE_API_KEY")

    cv_list = []
    
    # Iterate over all CVs in the directory
    for filename in os.listdir(CV_DIRECTORY):
        if filename.endswith(".pdf"):
            cv_path = os.path.join(CV_DIRECTORY, filename)
            
            print(f"Processing {filename}...")

            try:
                pipeline = DataProcessing(cv_path)
                processed_cv_data = pipeline.process_cv()
                cv_list.append(processed_cv_data)  # Add to CV list for ranking
                
            except Exception as e:
                print(f"Error processing {filename}: {e}")
                continue  # Skip problematic files
    
    if not cv_list:
        print("No CVs processed successfully.")
        return
    
    # Get initial ranking
    initial_results = reranker.get_initial_results(job_description, cv_list)
    
    print("\n=== Initial Ranking ===")
    for i, result in enumerate(initial_results):
        print(f"{i+1}. {result['cv_data']['email']} - Score: {result['initial_score']:.4f}")
    
    # Define custom ranking weights
    custom_weights = {
        "relevance": 0.5,
        "skills": 0.3,
        "experience": 0.2,
        "education": 0.1
    }
    
    # Rerank CVs
    reranked_results = reranker.rerank_results(
        job_description, 
        initial_results,
        top_n=5,
        additional_weights=custom_weights
    )

    print("\n=== Reranked Results ===")
    for i, result in enumerate(reranked_results):
        print(f"{i+1}. {result['cv_data']['email']}")
        print(f"   Cohere Score: {result['rerank_score']:.4f}")
        print(f"   Combined Score: {result['combined_score']:.4f}")
    
    # Save results to JSON
    with open("ranked_results.json", "w") as f:
        json.dump(reranked_results, f, indent=4)

    print("\nRanking results saved to ranked_results.json")

if __name__ == '__main__':
    main()
