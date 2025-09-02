from typing import List, Dict, Any
import numpy as np
from sentence_transformers import SentenceTransformer

class CVJobReranker:
    def __init__(self):
        """Initialize the BGE Reranker."""
        # Better model for improved scoring
        self.improved_embedder = SentenceTransformer('paraphrase-mpnet-base-v2')
        # Default model for backward compatibility
        self.embedder = SentenceTransformer('all-MiniLM-L6-v2')

    def rerank(self, job_description: str, cv_list: List[Dict[str, Any]], top_n: int = 5, use_improved_model: bool = False) -> List[Dict[str, Any]]:
        """
        Rerank CVs based on the BGE method.

        Args:
            job_description (str): Job description text
            cv_list (List[Dict]): List of processed CVs
            top_n (int): Number of top candidates to return
            use_improved_model (bool): Whether to use the improved embedding model

        Returns:
            List[Dict]: Reranked CVs
        """
        # Prepare texts
        cv_texts = self._prepare_cv_texts(cv_list)
        
        # Select which embedder to use
        embedder = self.improved_embedder if use_improved_model else self.embedder
        print(f"Using {'improved MPNet' if use_improved_model else 'default MiniLM'} model for embeddings")

        # Embed job description and CVs
        job_embedding = embedder.encode([job_description])[0]
        cv_embeddings = embedder.encode(cv_texts)

        # Compute cosine similarities
        similarities = np.dot(cv_embeddings, job_embedding)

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

    def rank(self, job_description: str, cv_list: List[Dict[str, Any]], top_n: int = 5, use_improved_model: bool = False) -> List[Dict[str, Any]]:
        """
        Initial ranking of CVs based on the BGE method.
        
        Args:
            job_description (str): Job description text
            cv_list (List[Dict]): List of processed CVs
            top_n (int): Number of top candidates to return
            use_improved_model (bool): Whether to use the improved embedding model
            
        Returns:
            List[Dict]: Ranked CVs
        """
        # This method serves as the initial ranking before reranking
        return self.rerank(job_description, cv_list, top_n, use_improved_model)