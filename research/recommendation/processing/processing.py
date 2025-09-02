from pdfminer.high_level import extract_text
from ollama import chat
import json
import re
from typing import List, Dict, Any

class DataProcessing:
    text = None
    organized_text = None
    
    def __init__(self, cv):
        self.cv = cv

    def process_cv(self) -> dict:
        self.extract_text()
        self.organize_text()
        email = self.extract_email()
        experiences = self.extract_experiences()
        education = self.extract_education()
        skills = self.extract_skills()
        
        # Format as JSON
        data = {
            "email": email,
            "experiences": experiences,
            "education": education,
            "skills": skills
        }
        
        return data
  
    def extract_text(self):
        self.text = extract_text(self.cv)
        
    def organize_text(self):
        response = chat(model='llama3.1', messages=[{
            'role': 'user',
            'content': f'Organize the text: {self.text}',
        }])
        self.organized_text = response['message']['content']
        
    def extract_email(self):
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        emails = re.findall(email_pattern, self.organized_text)
        return emails[0] if emails else None
        
    def extract_experiences(self):
        response = chat(model='llama3.1', messages=[{
            'role': 'user',
            'content': f'Return the work experiences in a list:\n{self.organized_text}',
        }])
        experiences_raw = response['message']['content']
        return [exp.strip() for exp in experiences_raw.split('\n') if exp]
        
    def extract_education(self):
        response = chat(model='llama3.1', messages=[{
            'role': 'user',
            'content': f'Extract education details as a list: {self.organized_text}',
        }])
        education_raw = response['message']['content']
        return [edu.strip() for edu in education_raw.split('\n') if edu]
        
    def extract_skills(self):
        response = chat(model='llama3.1', messages=[{
            'role': 'user',
            'content': f'Extract skills as a list: {self.organized_text}',
        }])
        skills_raw = response['message']['content']
        return [skill.strip() for skill in skills_raw.split('\n') if skill]
        
    def to_json(self, data):
        return json.dumps(data, indent=4)

# Example usage
if __name__ == "__main__":
    cohere_api_key = "YOUR_COHERE_API_KEY"  # Replace with your actual Cohere API key
    reranker = CVJobReranker(cohere_api_key)
    
    # Process multiple CVs
    cv_files = ["./cv/example1.pdf", "./cv/example2.pdf"]  # Add your CV file paths here
    cv_list = []
    
    for cv_file in cv_files:
        processor = DataProcessing(cv_file)
        cv_data = processor.process_cv()
        cv_list.append(cv_data)
    
    # Example job description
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
    
    # Get initial results
    initial_results = reranker.get_initial_results(job_description, cv_list)
    print("=== Initial Ranking ===")
    for i, result in enumerate(initial_results):
        print(f"{i+1}. {result['cv_data']['email']} - Score: {result['initial_score']:.4f}")
    
    # Define custom weights for reranking
    custom_weights = {
        "relevance": 0.5,
        "skills": 0.3,
        "experience": 0.2,
        "education": 0.1
    }
    
    # Rerank results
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
