// This script ensures all HTML pages include the footer-fix.css file

const fs = require('fs');
const path = require('path');

// Directories to check for HTML files
const dirsToCheck = [
  path.join(__dirname),  // Root directory
  path.join(__dirname, 'templates'),
  path.join(__dirname, 'templates', 'company_pages')
];

// Get all HTML files in the specified directories
let htmlFiles = [];
dirsToCheck.forEach(dir => {
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir)
      .filter(file => file.endsWith('.html'))
      .map(file => path.join(dir, file));
    htmlFiles = htmlFiles.concat(files);
  }
});

console.log(`Found ${htmlFiles.length} HTML files to check`);

// Process each HTML file
htmlFiles.forEach(filePath => {
  const fileName = path.basename(filePath);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Check if the file already includes footer-fix.css
  const hasFooterFix = content.includes('footer-fix.css');
  
  // Check if the file has a head section
  const hasHead = content.includes('</head>');
  
  if (hasHead && !hasFooterFix) {
    console.log(`Adding footer-fix.css to ${fileName}...`);
    
    // Determine the correct path to the CSS file based on file location
    let cssPath = '/static/styles/footer-fix.css';
    if (filePath.includes('templates\\company_pages')) {
      cssPath = '/static/styles/footer-fix.css'; // From company_pages folder to static
    } else if (filePath.includes('templates')) {
      cssPath = '../static/styles/footer-fix.css'; // From templates folder to static
    } else {
      cssPath = './static/styles/footer-fix.css'; // From root folder
    }
    
    // Insert the link to footer-fix.css before the closing head tag
    const headEndPos = content.indexOf('</head>');
    const cssLink = `    <link rel="stylesheet" href="${cssPath}">\n`;
    content = content.substring(0, headEndPos) + cssLink + content.substring(headEndPos);
    
    // Write the updated content back to the file
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Updated ${fileName}`);
  } else if (hasFooterFix) {
    console.log(`✓ ${fileName} already includes footer-fix.css`);
  } else {
    console.log(`! ${fileName} has no head section, skipping`);
  }
});

console.log('All HTML files processed.');
