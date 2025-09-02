from typing import List, Dict, Any
import os
import PyPDF2

class DataProcessing:
    def __init__(self, file_path: str):
        self.file_path = file_path

    def process_cv(self) -> Dict[str, Any]:
        """
        Process the CV PDF file and extract relevant information.
        
        Returns:
            Dict[str, Any]: A dictionary containing extracted CV data.
        """
        cv_data = {
            'email': None,
            'skills': [],
            'experiences': [],
            'education': []
        }
        
        # Read the PDF file
        with open(self.file_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            text = ""
            for page in reader.pages:
                text += page.extract_text() + "\n"
        
        # Extract information from the text
        self._extract_email(cv_data, text)
        self._extract_skills(cv_data, text)
        self._extract_experiences(cv_data, text)
        self._extract_education(cv_data, text)
        
        return cv_data

    def _extract_email(self, cv_data: Dict[str, Any], text: str):
        # Simple regex to find email in the text
        import re
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        match = re.search(email_pattern, text)
        if match:
            cv_data['email'] = match.group(0)

    def _extract_skills(self, cv_data: Dict[str, Any], text: str):
        # Example logic to extract skills
        skills_section = self._find_section(text, "Skills")
        if skills_section:
            cv_data['skills'] = [skill.strip() for skill in skills_section.split(",")]

    def _extract_experiences(self, cv_data: Dict[str, Any], text: str):
        # Example logic to extract experiences
        experiences_section = self._find_section(text, "Experience")
        if experiences_section:
            cv_data['experiences'] = [exp.strip() for exp in experiences_section.split("|")]

    def _extract_education(self, cv_data: Dict[str, Any], text: str):
        # Example logic to extract education
        education_section = self._find_section(text, "Education")
        if education_section:
            cv_data['education'] = [edu.strip() for edu in education_section.split("|")]

    def _find_section(self, text: str, section_title: str) -> str:
        # Find the section in the text based on the title
        section_pattern = rf"{section_title}:(.*?)(?=\n[A-Z])"
        match = re.search(section_pattern, text, re.DOTALL)
        return match.group(1).strip() if match else None