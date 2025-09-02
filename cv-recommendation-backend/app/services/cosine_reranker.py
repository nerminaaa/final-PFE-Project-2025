from typing import List, Dict, Any
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from sentence_transformers import SentenceTransformer

class CosineReranker:
    def __init__(self):
        """Initialize the Cosine Similarity Reranker."""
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