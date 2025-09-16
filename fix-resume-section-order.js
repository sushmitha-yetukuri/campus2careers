// This script fixes the issue with footer appearing above resume templates section
// by ensuring the resume templates section appears before the footer in all company pages

const fs = require('fs');
const path = require('path');

// Path to company pages
const companyPagesDir = path.join(__dirname, 'templates', 'company_pages');

// Get all HTML files in the company pages directory
const companyFiles = fs.readdirSync(companyPagesDir)
  .filter(file => file.endsWith('.html'));

console.log(`Found ${companyFiles.length} company HTML files to process`);

// Process each company page
companyFiles.forEach(file => {
  const filePath = path.join(companyPagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find footer section with various possible comment formats
  const footerPatterns = [
    '<!-- Footer Section -->',
    '<!-- Footer -->',
    '<footer class="footer">',
    '<footer '
  ];
  
  // Find resume templates section with various possible formats
  const resumePatterns = [
    '<!-- Resume Templates Section -->',
    '<!-- Resume Templates -->',
    '<section class="content-section resume-section"',
    '<section id="resume-templates"',
    '<div id="resume-templates"'
  ];
  
  // Find positions
  let footerIndex = -1;
  let footerPattern = '';
  for (const pattern of footerPatterns) {
    const index = content.indexOf(pattern);
    if (index !== -1 && (footerIndex === -1 || index < footerIndex)) {
      footerIndex = index;
      footerPattern = pattern;
    }
  }
  
  let resumeTemplatesIndex = -1;
  let resumePattern = '';
  for (const pattern of resumePatterns) {
    const index = content.indexOf(pattern);
    if (index !== -1 && (resumeTemplatesIndex === -1 || index < resumeTemplatesIndex)) {
      resumeTemplatesIndex = index;
      resumePattern = pattern;
    }
  }
  
  // Check if resume templates section exists and is after the footer
  if (footerIndex !== -1 && resumeTemplatesIndex !== -1 && resumeTemplatesIndex > footerIndex) {
    console.log(`Fixing order in ${file}...`);
    
    // Find the complete resume templates section
    let resumeTemplatesStart = resumeTemplatesIndex;
    let sectionDepth = 0;
    let resumeTemplatesEnd = -1;
    
    // If it's a section element, find the matching closing tag
    if (resumePattern.includes('<section')) {
      sectionDepth = 1;
      let searchPos = resumeTemplatesStart + resumePattern.length;
      while (sectionDepth > 0 && searchPos < content.length) {
        const openTagPos = content.indexOf('<section', searchPos);
        const closeTagPos = content.indexOf('</section>', searchPos);
        
        if (closeTagPos !== -1 && (openTagPos === -1 || closeTagPos < openTagPos)) {
          sectionDepth--;
          searchPos = closeTagPos + '</section>'.length;
          if (sectionDepth === 0) {
            resumeTemplatesEnd = searchPos;
          }
        } else if (openTagPos !== -1) {
          sectionDepth++;
          searchPos = openTagPos + '<section'.length;
        } else {
          break;
        }
      }
    } else if (resumePattern.includes('<div')) {
      sectionDepth = 1;
      let searchPos = resumeTemplatesStart + resumePattern.length;
      while (sectionDepth > 0 && searchPos < content.length) {
        const openTagPos = content.indexOf('<div', searchPos);
        const closeTagPos = content.indexOf('</div>', searchPos);
        
        if (closeTagPos !== -1 && (openTagPos === -1 || closeTagPos < openTagPos)) {
          sectionDepth--;
          searchPos = closeTagPos + '</div>'.length;
          if (sectionDepth === 0) {
            resumeTemplatesEnd = searchPos;
          }
        } else if (openTagPos !== -1) {
          sectionDepth++;
          searchPos = openTagPos + '<div'.length;
        } else {
          break;
        }
      }
    } else {
      // For comments, find the next section end
      resumeTemplatesEnd = content.indexOf('</section>', resumeTemplatesStart) + '</section>'.length;
    }
    
    if (resumeTemplatesEnd > resumeTemplatesStart) {
      const resumeTemplatesSection = content.substring(resumeTemplatesStart, resumeTemplatesEnd);
      
      // Remove the resume templates section from its current position
      content = content.substring(0, resumeTemplatesStart) + content.substring(resumeTemplatesEnd);
      
      // Insert it before the footer
      content = content.substring(0, footerIndex) + resumeTemplatesSection + '\n\n    ' + content.substring(footerIndex);
      
      // Save the updated file
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✓ Fixed ${file}`);
    } else {
      console.log(`! Could not determine end of resume section in ${file}`);
    }
  } else if (resumeTemplatesIndex !== -1 && footerIndex !== -1 && resumeTemplatesIndex < footerIndex) {
    console.log(`✓ ${file} already has the correct order.`);
  } else if (resumeTemplatesIndex === -1) {
    console.log(`! ${file} does not have a resume templates section.`);
  } else if (footerIndex === -1) {
    console.log(`! ${file} does not have a footer section.`);
  } else {
    console.log(`? ${file} has an unexpected structure.`);
  }
});

console.log('All company pages processed.');

// Add a general CSS fix to ensure the footer always stays at the bottom
// by updating the footer-fix.css file
const footerCssPath = path.join(__dirname, 'static', 'styles', 'footer-fix.css');
let footerCss = fs.readFileSync(footerCssPath, 'utf8');

// Check if the body CSS already has the needed properties
if (!footerCss.includes('min-height: 100vh')) {
  footerCss = `/* Footer Fix Styles - Updated */
html, body {
    height: 100%;
    margin: 0;
    padding: 0;
}

body {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

main, .main-content, .content-wrapper {
    flex: 1 0 auto; /* This ensures content takes up all space except footer */
    display: block;
    width: 100%;
}

/* Resume sections should be in the main content area */
.resume-section {
    order: -1; /* Ensures resume section comes before footer in flexbox layout */
}

.footer {
    margin-top: auto; /* Push footer to bottom */
    flex-shrink: 0; /* Prevent footer from shrinking */
    order: 999; /* Ensure footer is last */
}

/* Fix z-index and positioning issues */
.navbar {
    z-index: 1000;
}
`;

  fs.writeFileSync(footerCssPath, footerCss, 'utf8');
  console.log('Updated footer-fix.css with enhanced styling');
} else {
  console.log('footer-fix.css already has the necessary styling');
}
