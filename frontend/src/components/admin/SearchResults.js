// src/components/admin/SearchResults.js
import React from 'react';

const SearchResults = ({ results }) => {
  if (!results || results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-lg">
        <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
        </svg>
        <div className="text-gray-500 text-lg">No matching CVs found</div>
        <p className="text-gray-400 mt-2">Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {results.map((cv, index) => (
        <div 
          key={cv.id} 
          className="border border-gray-200 rounded-lg p-5 hover:bg-gray-50 transition-colors relative overflow-hidden"
        >
          {/* Match score indicator */}
          <div 
            className="absolute top-0 left-0 h-1 bg-blue-500 transition-all" 
            style={{ width: `${cv.match_score}%` }}
          ></div>
          
          <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
            <div className="flex-grow">
              <h3 className="font-semibold text-xl text-gray-800">{cv.user.name}</h3>
              <p className="text-gray-600">{cv.user.email}</p>
              
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                  Match: {cv.match_score.toFixed(1)}%
                </span>
                <span className="inline-flex items-center bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded-full">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  Updated: {new Date(cv.updated_at).toLocaleDateString()}
                </span>
              </div>
              
              {cv.key_skills && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Key Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {cv.key_skills.slice(0, 5).map((skill, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                    {cv.key_skills.length > 5 && (
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full flex items-center">
                        +{cv.key_skills.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
              <a 
                href={`/api/cv/download/${cv.id}`} 
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-4 rounded-lg transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                </svg>
                Download CV
              </a>
              <button 
                className="inline-flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm py-2 px-4 rounded-lg transition-colors"
                onClick={() => window.open(`/admin/cv/${cv.id}`, '_blank')}
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                View Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchResults;