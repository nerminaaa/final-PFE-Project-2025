from typing import List, Dict, Any
import os
import requests

class CohereReranker:
    def __init__(self, api_key: str):
        """Initialize the Cohere Reranker with the provided API key."""
        self.api_key = api_key
        self.api_url = "https://api.cohere.ai/rerank"

    def rerank_results(self, job_description: str, cv_list: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Rerank CVs using the Cohere API based on the job description.

        Args:
            job_description (str): The job description text.
            cv_list (List[Dict]): List of processed CVs.

        Returns:
            List[Dict]: Reranked CVs with scores.
        """
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

        # Prepare the request payload
        payload = {
            "query": job_description,
            "documents": [cv['cv_text'] for cv in cv_list]
        }

        # Make the API request
        response = requests.post(self.api_url, headers=headers, json=payload)
        response_data = response.json()

        # Check for errors in the response
        if response.status_code != 200 or 'scores' not in response_data:
            raise Exception(f"Error from Cohere API: {response_data.get('message', 'Unknown error')}")

        # Combine CVs with their scores
        results = [
            {
                'cv_data': cv,
                'rerank_score': score
            }
            for cv, score in zip(cv_list, response_data['scores'])
        ]

        # Sort results by rerank score
        results.sort(key=lambda x: x['rerank_score'], reverse=True)

        return results

    def get_initial_results(self, job_description: str, cv_list: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Get initial results from the Cohere API.

        Args:
            job_description (str): The job description text.
            cv_list (List[Dict]): List of processed CVs.

        Returns:
            List[Dict]: Initial CVs with scores.
        """
        return self.rerank_results(job_description, cv_list)