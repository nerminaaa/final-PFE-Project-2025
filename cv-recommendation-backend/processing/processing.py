import re
import os
import PyPDF2
from typing import List, Dict, Any, Optional

class DataProcessing:
    def __init__(self, file_path: str):
        self.file_path = file_path
        self.extracted_text = self._extract_text_from_pdf()
        
    def _extract_text_from_pdf(self) -> str:
        """Extract text from the PDF file."""
        try:
            with open(self.file_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                text = ""
                for page_num in range(len(pdf_reader.pages)):
                    text += pdf_reader.pages[page_num].extract_text()
                return text
        except Exception as e:
            print(f"Error extracting text from PDF: {e}")
            return ""
    
    def process_cv(self) -> dict:
        """
        Process the CV from the given PDF file and return structured data.
        
        Returns:
            dict: Processed CV data containing email, skills, experiences, and education.
        """
        # Extract data from the CV text
        cv_data = {
            'email': self.extract_email(),
            'skills': self.extract_skills(),
            'experiences': self.extract_experiences(),
            'education': self.extract_education(),
            'full_name': self.extract_name()
        }
        
        # Extract the filename without directory
        cv_data['filename'] = os.path.basename(self.file_path)
        
        # Include a snippet of the full text for debugging
        cv_data['text_snippet'] = self.extracted_text[:200] + "..." if self.extracted_text else ""
        
        return cv_data
    
    def extract_name(self) -> str:
        """Extract full name from the CV text."""
        if not self.extracted_text:
            return "Unknown Candidate"
            
        # Try to find name at the beginning of the document
        # Names are often at the top of the CV, usually within first few lines
        lines = self.extracted_text.split('\n')
        potential_names = [line.strip() for line in lines[:10] if line.strip()]
        
        # Common name patterns (usually all caps or first few lines)
        for line in potential_names:
            # If line is all caps and between 5-40 chars, likely a name
            if line.isupper() and 5 <= len(line) <= 40 and not re.search(r'\d', line):
                return line.title()
            
            # If line contains only letters and spaces, between 5-40 chars
            if re.match(r'^[A-Za-z\s]+$', line) and 5 <= len(line) <= 40:
                # Check if it doesn't contain common header words
                if not re.search(r'(?i)curriculum|vitae|resume|cv', line):
                    return line
        
        # If no name found in usual places, try to extract from the filename
        filename = os.path.basename(self.file_path)
        # Remove extension
        filename_no_ext = os.path.splitext(filename)[0]
        # Remove common prefixes and replace separators with spaces
        name_from_filename = re.sub(r'(?i)cv_|resume_|cv-|resume-', '', filename_no_ext)
        name_from_filename = name_from_filename.replace('_', ' ').replace('-', ' ')
        
        # Clean up the name - remove numbers and non-alphabetic characters
        name_from_filename = re.sub(r'[^a-zA-Z\s]', '', name_from_filename)
        name_from_filename = re.sub(r'\s+', ' ', name_from_filename).strip()
        
        # Make sure each part of the name is properly capitalized
        if name_from_filename:
            name_from_filename = ' '.join(word.capitalize() for word in name_from_filename.split())
            # Don't return very short names or very long strings
            if 5 <= len(name_from_filename) <= 40:
                print(f"Using name from filename: {name_from_filename}")
                return name_from_filename
        
        # If all else fails, try to find patterns like "Name: John Doe" in the text
        name_patterns = [
            r'(?i)name\s*:\s*([A-Za-z\s]{5,40})',
            r'(?i)^([A-Za-z\s]{5,40})\s*\|\s*',
            r'(?i)^([A-Za-z\s]{5,40})\s*-\s*'
        ]
        
        for pattern in name_patterns:
            match = re.search(pattern, self.extracted_text)
            if match:
                potential_name = match.group(1).strip()
                if not re.search(r'(?i)curriculum|vitae|resume|cv', potential_name):
                    return potential_name
        
        # If we still don't have a name, create one from the file path
        parent_dir = os.path.basename(os.path.dirname(self.file_path))
        if parent_dir and parent_dir != "uploads" and len(parent_dir) > 3:
            dir_name = parent_dir.replace('_', ' ').replace('-', ' ').title()
            if not re.search(r'(?i)cv|resume|temp|tmp|pdf', dir_name):
                return f"{dir_name}"
        
        return "Unknown Candidate"

    def extract_email(self) -> str:
        """Extract email address from the CV text."""
        if not self.extracted_text:
            return "email@not.found"
            
        # Common email regex pattern
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        emails = re.findall(email_pattern, self.extracted_text)
        
        # Return the first email found or a default
        return emails[0] if emails else "email@not.found"

    def extract_skills(self) -> List[str]:
        """Extract skills from the CV text."""
        if not self.extracted_text:
            return ["No skills found"]
            
        # Look for skills section indicators
        skills_text = ""
        patterns = [
            r'(?i)(?:SKILLS|TECHNICAL SKILLS|KEY SKILLS|EXPERTISE).*?\n(.*?)(?:\n\n|\Z)',
            r'(?i)(?:SKILLS|TECHNICAL SKILLS|KEY SKILLS|EXPERTISE)[\s\n:]+([^\n]+(?:\n[^\n]+)*)',
        ]
        
        for pattern in patterns:
            matches = re.search(pattern, self.extracted_text, re.DOTALL)
            if matches:
                skills_text = matches.group(1)
                break
        
        if not skills_text:
            # If no skills section found, use common skill keywords
            technical_skills = [
                "Python", "Java", "JavaScript", "C++", "C#", "SQL", "PHP", "Ruby", "Swift",
                "HTML", "CSS", "React", "Angular", "Vue", "Node.js", "Django", "Flask",
                "Machine Learning", "Deep Learning", "Data Analysis", "Data Science",
                "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Git",
                "Agile", "Scrum", "DevOps", "CI/CD", "Project Management"
            ]
            
            # Find any technical skills mentioned in the text
            found_skills = [skill for skill in technical_skills if skill.lower() in self.extracted_text.lower()]
            return found_skills if found_skills else ["No specific skills identified"]
        
        # Clean and process skills text
        skills = []
        
        # Split by common separators or line breaks
        for splitter in [',', '•', '|', '\n']:
            if splitter in skills_text:
                skills = [s.strip() for s in skills_text.split(splitter) if s.strip()]
                break
                
        if not skills:
            skills = [skills_text.strip()]
        
        # Clean up skills (remove very long "skills" that are likely paragraphs)
        skills = [skill for skill in skills if len(skill) < 50]
        
        return skills[:10] if skills else ["No specific skills identified"]

    def extract_experiences(self) -> List[str]:
        """Extract work experiences from the CV text."""
        if not self.extracted_text:
            return ["No experience found"]
            
        # Look for experience section indicators
        experience_text = ""
        patterns = [
            r'(?i)(?:EXPERIENCE|WORK EXPERIENCE|EMPLOYMENT|WORK HISTORY).*?\n(.*?)(?:(?:EDUCATION|SKILLS|PROJECTS|REFERENCES)\b|\Z)',
            r'(?i)(?:EXPERIENCE|WORK EXPERIENCE|EMPLOYMENT|WORK HISTORY)[\s\n:]+([^\n]+(?:\n[^\n]+)*)',
        ]
        
        for pattern in patterns:
            matches = re.search(pattern, self.extracted_text, re.DOTALL)
            if matches:
                experience_text = matches.group(1)
                break
        
        if not experience_text:
            # If no experience section clearly found, look for company names with dates
            exp_pattern = r'(?:\d{4}\s*[-–—]\s*(?:\d{4}|Present|Current)|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s*\d{4}).*?(?:[A-Z][a-z]+\s*){1,3}(?:Inc|LLC|Company|Corp|Ltd)'
            experiences = re.findall(exp_pattern, self.extracted_text, re.IGNORECASE)
            return experiences[:5] if experiences else ["No specific experience details found"]
        
        # Try to identify individual positions or roles
        positions = []
        
        # Look for job titles with companies
        job_patterns = [
            r'(?:\b(?:Senior|Lead|Principal|Junior|Associate|Assistant|Chief)\b)?\s*(?:\b(?:Software|Systems|Data|Product|Project|Program)\b)?\s*(?:\b(?:Engineer|Developer|Analyst|Scientist|Manager|Director|Officer|Administrator|Designer)\b)',
            r'\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s*\d{4}\s*[-–—]',
            r'\d{4}\s*[-–—]\s*(?:\d{4}|Present|Current)',
        ]
        
        # Extract complete sentences or line segments
        segments = re.split(r'(?<=[.!?])\s+|\n+', experience_text)
        positions = [segment.strip() for segment in segments if len(segment.strip()) > 20 and len(segment.strip()) < 200]
        
        # If no good segments, look for job title patterns
        if not positions:
            for pattern in job_patterns:
                matches = re.finditer(pattern, experience_text, re.IGNORECASE)
                for match in matches:
                    # Take a reasonable chunk around each match
                    start = max(0, match.start() - 30)
                    end = min(len(experience_text), match.end() + 50)
                    positions.append(experience_text[start:end].strip())
        
        # Deduplicate and limit
        seen = set()
        unique_positions = []
        for pos in positions:
            if pos not in seen and len(pos.split()) > 3:  # Avoid very short fragments
                seen.add(pos)
                unique_positions.append(pos)
                
        return unique_positions[:5] if unique_positions else ["No specific experience details found"]

    def extract_education(self) -> List[str]:
        """Extract education details from the CV text."""
        if not self.extracted_text:
            return ["No education found"]
            
        # Look for education section indicators
        education_text = ""
        patterns = [
            r'(?i)(?:EDUCATION|ACADEMIC|QUALIFICATIONS).*?\n(.*?)(?:(?:EXPERIENCE|SKILLS|PROJECTS|REFERENCES)\b|\Z)',
            r'(?i)(?:EDUCATION|ACADEMIC|QUALIFICATIONS)[\s\n:]+([^\n]+(?:\n[^\n]+)*)',
        ]
        
        for pattern in patterns:
            matches = re.search(pattern, self.extracted_text, re.DOTALL)
            if matches:
                education_text = matches.group(1)
                break
        
        if not education_text:
            # If no education section found, look for degree indicators
            edu_patterns = [
                r'\b(?:Bachelor|Master|PhD|Doctoral|BSc|BA|MSc|MA|MBA|BEng|MEng)\b.*?\b(?:University|College|Institute|School)\b[^.]*',
                r'\b(?:University|College|Institute|School)\b\s*of\s*[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*',
            ]
            
            for pattern in edu_patterns:
                matches = re.findall(pattern, self.extracted_text)
                if matches:
                    return [match.strip() for match in matches[:3]]
                    
            return ["No education details found"]
        
        # Extract complete sentences or line segments from education section
        segments = re.split(r'(?<=[.!?])\s+|\n+', education_text)
        education_items = [segment.strip() for segment in segments if len(segment.strip()) > 10]
        
        # If no good segments, look for degree and institution patterns
        if not education_items:
            degree_pattern = r'\b(?:Bachelor|Master|PhD|Doctoral|BSc|BA|MSc|MA|MBA|BEng|MEng)\b.*?\b(?:University|College|Institute|School)\b[^.]*'
            matches = re.findall(degree_pattern, education_text)
            education_items = [match.strip() for match in matches]
            
        # Deduplicate and limit
        seen = set()
        unique_items = []
        for item in education_items:
            if item not in seen and len(item.split()) > 2:  # Avoid very short fragments
                seen.add(item)
                unique_items.append(item)
                
        return unique_items[:3] if unique_items else ["No specific education details found"]