from typing import List, Dict, Any
from reranking.bge_reranker import CVJobReranker
from processing.processing import DataProcessing

class BGEReranker:
    def __init__(self, use_improved_scoring=False):
        """
        Initialize the BGE Reranker.
        
        Args:
            use_improved_scoring (bool): Flag to use the improved scoring model
        """
        self.reranker = CVJobReranker()
        self.use_improved_scoring = use_improved_scoring
        print(f"BGEReranker initialized with use_improved_scoring={use_improved_scoring}")
        
    def process_cv(self, file_path: str) -> Dict[str, Any]:
        """
        Process a CV from a PDF file.
        
        Args:
            file_path (str): Path to the PDF file
            
        Returns:
            Dict[str, Any]: Processed CV data
        """
        try:
            processor = DataProcessing(file_path)
            cv_data = processor.process_cv()
            
            # Ensure the filename is included in the CV data
            if "filename" not in cv_data and file_path:
                cv_data["filename"] = os.path.basename(file_path)
                
            return cv_data
        except Exception as e:
            print(f"Error in process_cv: {str(e)}")
            return None

    def get_initial_results(self, job_description: str, cv_list: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Get initial ranking results using the BGE method.
        
        Args:
            job_description (str): Job description text
            cv_list (List[Dict]): List of processed CVs
        
        Returns:
            List[Dict]: Initial ranked CVs
        """
        # Use the improved model if requested
        model_params = {}
        if self.use_improved_scoring:
            model_params = {"use_improved_model": True}
            print("Using improved scoring model for initial ranking")
            
        return self.reranker.rank(job_description, cv_list, **model_params)

    def rerank_results(self, job_description: str, initial_results: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Rerank the initial results based on additional criteria.
        
        Args:
            job_description (str): Job description text
            initial_results (List[Dict]): Initial ranked CVs
        
        Returns:
            List[Dict]: Reranked CVs
        """
        try:
            if not initial_results:
                print("No initial results to rerank")
                return []
                
            print(f"Reranking {len(initial_results)} results")
            print(f"Sample result keys: {list(initial_results[0].keys())}")
            
            # Extract the CV data for reranking
            cv_data_list = []
            for item in initial_results:
                cv_data = item.get("cv_data")
                if cv_data:
                    cv_data_list.append(cv_data)
                else:
                    print(f"Warning: Missing cv_data in item: {item}")
            
            if not cv_data_list:
                print("No valid CV data found for reranking")
                return initial_results
                
            # Get the reranked results
            print(f"Sending {len(cv_data_list)} CV data items for reranking")
            
            # Use the improved scoring model if enabled
            model_params = {}
            if self.use_improved_scoring:
                model_params = {"use_improved_model": True}
                print("Using improved scoring model for reranking")
            
            reranked = self.reranker.rerank(job_description, cv_data_list, **model_params)
            
            if not reranked:
                print("Reranker returned no results")
                return initial_results
                
            print(f"Got back {len(reranked)} reranked results")
            
            # Create a mapping from CV data back to initial results
            # This works better than assuming the order is preserved
            result_map = {}
            for idx, result in enumerate(initial_results):
                cv_data = result.get("cv_data", {})
                email = cv_data.get("email", "")
                if email:
                    result_map[email] = idx
            
            # Merge the reranked results back with the original data
            for rerank_result in reranked:
                cv_data = rerank_result.get("cv_data", {})
                email = cv_data.get("email", "")
                similarity_score = rerank_result.get("similarity_score", 0)
                
                if email and email in result_map:
                    idx = result_map[email]
                    # Add the rerank score to the original data
                    initial_results[idx]["rerank_score"] = similarity_score
                    initial_results[idx]["combined_score"] = similarity_score
                    initial_results[idx]["initial_score"] = initial_results[idx].get("similarity_score", similarity_score)
                else:
                    print(f"Warning: Could not find matching initial result for email {email}")
            
            # Ensure all results have a combined_score
            for result in initial_results:
                if "combined_score" not in result:
                    result["combined_score"] = result.get("similarity_score", 0)
                    result["rerank_score"] = result.get("similarity_score", 0)
                    result["initial_score"] = result.get("similarity_score", 0)
            
            # Sort by combined score
            sorted_results = sorted(initial_results, key=lambda x: x.get("combined_score", 0), reverse=True)
            
            return sorted_results
        except Exception as e:
            print(f"Error in rerank_results: {str(e)}")
            # Return the initial results if reranking fails
            return initial_results