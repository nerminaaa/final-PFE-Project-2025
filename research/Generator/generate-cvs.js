// Script to generate CV PDFs with realistic content
// Save this as generate-pdf-cvs.js

const { generateCVsAsPDFs } = require('./cv-generator-template.js');

// Configuration
const NUM_CVS = 30; // Will generate 10 per sector (Technology, Marketing, Finance)
const OUTPUT_DIR = './generated_cvs_pdf';

// Main function
async function main() {
  console.log(`Starting CV generation process...`);
  console.log(`Target: ${NUM_CVS} CVs in ${OUTPUT_DIR}\n`);
  
  try {
    // Generate the CVs as PDFs
    const results = await generateCVsAsPDFs(NUM_CVS, OUTPUT_DIR);
    
    // Count distribution
    const distribution = results.reduce((acc, cv) => {
      const key = `${cv.sector} (${cv.language})`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    
    // Print final summary
    console.log('\nDistribution by sector and language:');
    Object.entries(distribution).forEach(([key, count]) => {
      console.log(`- ${key}: ${count} CVs`);
    });
    
    console.log('\nProcess completed successfully!');
    
  } catch (error) {
    console.error('Error in PDF generation process:', error);
    process.exit(1);
  }
}

// Run the main function
main().catch(console.error);

/*
To run this script:
1. Install required dependencies:
   npm install puppeteer fs-extra path
2. Save the CV generator code as 'realistic-cv-generator.js'
3. Save this file as 'generate-pdf-cvs.js'
4. Run the script:
   node generate-pdf-cvs.js
*/