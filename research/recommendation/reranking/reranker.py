import os
import json
import torch
from transformers import AutoTokenizer, AutoModel
import numpy as np
from typing import List, Dict, Any

class CVEmbedder:
    def __init__(self, model_name='sentence-transformers/all-MiniLM-L6-v2'):
        """
        Initialize embedding model for CVs and job descriptions
        
        Args:
            model_name (str): Hugging Face model for embeddings
        """
        self.tokenizer = AutoTokenizer.from_pretrained(model_name)
        self.model = AutoModel.from_pretrained(model_name)
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.model.to(self.device)
        self.model.eval()
    
    def mean_pooling(self, model_output, attention_mask):
        """
        Mean pooling to create sentence embeddings
        
        Args:
            model_output (torch.Tensor): Model's token embeddings
            attention_mask (torch.Tensor): Attention mask for tokens
        
        Returns:
            torch.Tensor: Sentence embedding
        """
        token_embeddings = model_output.last_hidden_state
        input_mask_expanded = attention_mask.unsqueeze(-1).expand(token_embeddings.size()).float()
        sum_embeddings = torch.sum(token_embeddings * input_mask_expanded, 1)
        sum_mask = torch.clamp(input_mask_expanded.sum(1), min=1e-9)
        return sum_embeddings / sum_mask
    
    def embed_text(self, texts: List[str]) -> np.ndarray:
        """
        Generate embeddings for a list of texts
        
        Args:
            texts (List[str]): List of texts to embed
        
        Returns:
            np.ndarray: Embedding matrix
        """
        # Tokenize texts
        encoded_input = self.tokenizer(
            texts, 
            padding=True, 
            truncation=True, 
            return_tensors='pt', 
            max_length=512
        ).to(self.device)
        
        # Generate embeddings
        with torch.no_grad():
            model_output = self.model(**encoded_input)
            embeddings = self.mean_pooling(model_output, encoded_input['attention_mask'])
        
        # Normalize embeddings
        embeddings = torch.nn.functional.normalize(embeddings, p=2, dim=1)
        
        return embeddings.cpu().numpy()
    
    def compute_similarity(self, cv_embedding: np.ndarray, job_embedding: np.ndarray) -> float:
        """
        Compute cosine similarity between CV and job description embeddings
        
        Args:
            cv_embedding (np.ndarray): CV embedding
            job_embedding (np.ndarray): Job description embedding
        
        Returns:
            float: Similarity score
        """
        return float(np.dot(cv_embedding, job_embedding))  # Explicitly convert to Python float

class EnhancedCVReranker:
    def __init__(self):
        """Initialize embedder and other components"""
        self.embedder = CVEmbedder()
    
    def prepare_cv_text(self, cv_data: Dict[str, Any]) -> str:
        """
        Prepare comprehensive text representation of CV
        
        Args:
            cv_data (Dict): Processed CV data
        
        Returns:
            str: Comprehensive CV text
        """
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
    
    def rank_cvs(self, job_description: str, cv_list: List[Dict[str, Any]], top_n: int = 5) -> List[Dict[str, Any]]:
        """
        Rank CVs based on job description embedding similarity
        
        Args:
            job_description (str): Job description text
            cv_list (List[Dict]): List of processed CVs
            top_n (int): Number of top candidates to return
        
        Returns:
            List[Dict]: Ranked CVs with similarity scores
        """
        # Prepare texts
        cv_texts = [self.prepare_cv_text(cv) for cv in cv_list]
        
        # Embed job description
        job_embedding = self.embedder.embed_text([job_description])[0]
        
        # Embed CVs
        cv_embeddings = self.embedder.embed_text(cv_texts)
        
        # Compute similarities
        similarities = [
            self.embedder.compute_similarity(cv_emb, job_embedding) 
            for cv_emb in cv_embeddings
        ]
        
        # Create results with scores
        results = [
            {
                'cv_data': cv,
                'similarity_score': score,
                'cv_text': cv_text
            }
            for cv, score, cv_text in zip(cv_list, similarities, cv_texts)
        ]
        
        # Sort by similarity score
        results.sort(key=lambda x: x['similarity_score'], reverse=True)
        
        return results[:top_n]

