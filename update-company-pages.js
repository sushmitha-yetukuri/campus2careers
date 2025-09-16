// This script will update all company pages to include footer-fix.css and add the main-content wrapper

const fs = require('fs');
const path = require('path');

const companyPagesDir = path.join(__dirname, 'templates', 'company_pages');
const companyPages = [
  'accenture.html',
  'capgemini.html',
  'cognizant.html',
  'delloite.html',
  'hcl.html',
  'tcs.html',
  'tech_mahindra.html'
];

// Function to add footer-fix.css link to the head
function addFooterFixCss(content) {
  const cssLinkPattern = /<link rel="stylesheet" href="\/static\/styles\/companies.css">/;
  const cssLinkReplacement = '<link rel="stylesheet" href="/static/styles/companies.css">\n    <link rel="stylesheet" href="/static/styles/footer-fix.css">';
  return content.replace(cssLinkPattern, cssLinkReplacement);
}

// Function to add main-content wrapper div
function addMainContentWrapper(content) {
  // Insert opening div after body tag
  const bodyTagPattern = /<body>/;
  const bodyTagReplacement = '<body>\n    <div class="main-content">';
  
  // Insert closing div before footer
  const footerPattern = /<!-- Footer Section -->/;
  const footerReplacement = '</div> <!-- End main-content -->\n\n    <!-- Footer Section -->';
  
  let modifiedContent = content.replace(bodyTagPattern, bodyTagReplacement);
  modifiedContent = modifiedContent.replace(footerPattern, footerReplacement);
  
  return modifiedContent;
}

// Process each company page
companyPages.forEach(page => {
  const filePath = path.join(companyPagesDir, page);
  
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if footer-fix.css is already included
    if (!content.includes('/static/styles/footer-fix.css')) {
      content = addFooterFixCss(content);
    }
    
    // Check if main-content wrapper is already added
    if (!content.includes('<div class="main-content">')) {
      content = addMainContentWrapper(content);
    }
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${page} successfully.`);
  } catch (error) {
    console.error(`Error processing ${page}:`, error);
  }
});

console.log('All company pages have been updated.');
