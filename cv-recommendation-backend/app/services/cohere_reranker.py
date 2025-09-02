from typing import List, Dict, Any
import os
import requests

class CohereReranker:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.api_url = "https://api.cohere.ai/rerank"

    def rerank_results(self, job_description: str, cv_list: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        
        # Create text representations of CVs if cv_text is not available
        documents = []
        for cv in cv_list:
            if 'cv_text' in cv:
                documents.append(cv['cv_text'])
            else:
                # Create a text representation from available fields
                cv_text = self._create_cv_text(cv.get('cv_data', cv))
                documents.append(cv_text)
        
        # Use Cohere's rerank API format
        payload = {
            "query": job_description,
            "documents": documents
        }
        
        response = requests.post(self.api_url, headers=headers, json=payload)
        
        if response.status_code != 200:
            raise Exception(f"Error from Cohere API: {response.text}")
        
        results = response.json()
        
        # Map the results back to the cv_list
        reranked_results = []
        for idx, result in enumerate(results.get('results', [])):
            reranked_cv = cv_list[result.get('index', idx)].copy()
            reranked_cv['rerank_score'] = result.get('relevance_score', 0)
            reranked_results.append(reranked_cv)
        
        # Sort by rerank score
        reranked_results.sort(key=lambda x: x.get('rerank_score', 0), reverse=True)
        
        return reranked_results

    def get_initial_results(self, job_description: str, cv_list: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        # This method can be implemented if needed for initial results
        return cv_list  # Placeholder for initial results
    
    def _create_cv_text(self, cv_data: Dict[str, Any]) -> str:
        """Create a text representation of a CV when cv_text is not available."""
        parts = []
        
        # Add email
        if cv_data.get('email'):
            parts.append(f"Contact: {cv_data['email']}")
            
        # Add skills
        if cv_data.get('skills'):
            parts.append("Skills: " + ", ".join(cv_data['skills']))
            
        # Add experiences
        if cv_data.get('experiences'):
            parts.append("Experiences: " + " | ".join(cv_data['experiences']))
            
        # Add education
        if cv_data.get('education'):
            parts.append("Education: " + " | ".join(cv_data['education']))
            
        return " ".join(parts) if parts else "No CV text available"
