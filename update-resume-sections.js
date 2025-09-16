// This script will update all company pages with the improved resume templates section

const fs = require('fs');
const path = require('path');

const companyPagesDir = path.join(__dirname, 'templates', 'company_pages');
const companyPages = [
  'capgemini.html',
  'cognizant.html',
  'delloite.html',
  'hcl.html',
  'tcs.html',
  'tech_mahindra.html'
];

// Function to add resume-templates.css link to the head if it doesn't exist
function addResumeTemplatesCss(content) {
  if (!content.includes('/static/styles/resume-templates.css')) {
    const footerCssPattern = /<link rel="stylesheet" href="\/static\/styles\/footer-fix.css">/;
    const newCssLink = '<link rel="stylesheet" href="/static/styles/footer-fix.css">\n    <link rel="stylesheet" href="/static/styles/resume-templates.css">';
    return content.replace(footerCssPattern, newCssLink);
  }
  return content;
}

// Function to update the resume templates section with the new UI
function updateResumeTemplatesSection(content) {
  // Find the resume templates section using regex
  const resumeSectionRegex = /<section[^>]*id="resume-templates"[^>]*>[\s\S]*?<\/section>/;
  const match = content.match(resumeSectionRegex);
  
  if (match) {
    // Replace the old resume templates section with the new one
    const newResumeSection = `<section class="content-section resume-section" id="resume-templates">
        <div class="resume-container">
            <h2 class="section-title">Resume Templates</h2>
            <p class="section-subtitle">Professional resume templates to help you stand out in your job application</p>
            
            <div class="resume-grid">
                <div class="resume-card">
                    <div class="resume-card-header">
                        <div class="resume-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="resume-card-title">Academic CV</h3>
                    </div>
                    <div class="resume-card-content">
                        <p class="resume-card-description">Professional academic CV template ideal for research positions and graduate school applications. Features a clean, structured layout with sections for education, research, publications, and teaching experience.</p>
                    </div>
                    <div class="resume-card-footer">
                        <span class="resume-card-meta">PDF Format</span>
                        <a href="/static/assets/documents/resumes/academic-cv-template.pdf" target="_blank" class="resume-download-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </a>
                    </div>
                </div>
                
                <div class="resume-card">
                    <div class="resume-card-header">
                        <div class="resume-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="resume-card-title">Deedy Resume</h3>
                    </div>
                    <div class="resume-card-content">
                        <p class="resume-card-description">A clean, professional resume template with reversed styling that stands out from traditional formats. Perfect for tech positions with its modern design and clear organization of skills.</p>
                    </div>
                    <div class="resume-card-footer">
                        <span class="resume-card-meta">PDF Format</span>
                        <a href="/static/assets/documents/resumes/deedy-resume-reversed.pdf" target="_blank" class="resume-download-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </a>
                    </div>
                </div>
                
                <div class="resume-card">
                    <div class="resume-card-header">
                        <div class="resume-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="resume-card-title">Mathematics Resume</h3>
                    </div>
                    <div class="resume-card-content">
                        <p class="resume-card-description">Resume template ideal for technical and mathematical fields. Features sections specifically designed to highlight analytical abilities, technical skills, and quantitative achievements.</p>
                    </div>
                    <div class="resume-card-footer">
                        <span class="resume-card-meta">PDF Format</span>
                        <a href="/static/assets/documents/resumes/maths-volunteers.pdf" target="_blank" class="resume-download-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </a>
                    </div>
                </div>
                
                <div class="resume-card">
                    <div class="resume-card-header">
                        <div class="resume-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="resume-card-title">MTecks Resume</h3>
                    </div>
                    <div class="resume-card-content">
                        <p class="resume-card-description">Modern template specifically designed for IT professionals and software engineers. Features prominent sections for technical skills, projects, and professional experience in technology roles.</p>
                    </div>
                    <div class="resume-card-footer">
                        <span class="resume-card-meta">PDF Format</span>
                        <a href="/static/assets/documents/resumes/mtecks-resume.pdf" target="_blank" class="resume-download-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </a>
                    </div>
                </div>
            </div>
            
            <div class="resume-grid">
                <div class="resume-card">
                    <div class="resume-card-header">
                        <div class="resume-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="resume-card-title">NIT Patna Template</h3>
                    </div>
                    <div class="resume-card-content">
                        <p class="resume-card-description">A comprehensive resume template with academic focus, featuring sections for education, technical skills, projects, and extracurricular activities. Well-structured for engineering graduates.</p>
                    </div>
                    <div class="resume-card-footer">
                        <span class="resume-card-meta">PDF Format</span>
                        <a href="/static/assets/documents/resumes/nit-patna-resume-template-v2-dot-1.pdf" target="_blank" class="resume-download-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </a>
                    </div>
                </div>
                
                <div class="resume-card">
                    <div class="resume-card-header">
                        <div class="resume-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="resume-card-title">RenderCV Classic</h3>
                    </div>
                    <div class="resume-card-content">
                        <p class="resume-card-description">Classic, elegant resume format suitable for all industries. Features traditional sections with a clean, professional layout that highlights experience and skills in a reader-friendly format.</p>
                    </div>
                    <div class="resume-card-footer">
                        <span class="resume-card-meta">PDF Format</span>
                        <a href="/static/assets/documents/resumes/rendercv-classic-theme.pdf" target="_blank" class="resume-download-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </a>
                    </div>
                </div>
                
                <div class="resume-card">
                    <div class="resume-card-header">
                        <div class="resume-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="resume-card-title">SB2Nov Theme</h3>
                    </div>
                    <div class="resume-card-content">
                        <p class="resume-card-description">Modern, streamlined resume template with minimalist design. Features concise sections for experience and education with bold headings and plenty of white space for easy scanning.</p>
                    </div>
                    <div class="resume-card-footer">
                        <span class="resume-card-meta">PDF Format</span>
                        <a href="/static/assets/documents/resumes/rendercv-sb2nov-theme.pdf" target="_blank" class="resume-download-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </a>
                    </div>
                </div>
                
                <div class="resume-card">
                    <div class="resume-card-header">
                        <div class="resume-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h3 class="resume-card-title">Yuan's Template</h3>
                    </div>
                    <div class="resume-card-content">
                        <p class="resume-card-description">Creative yet professional resume template with unique layout. Features a balanced design with effective use of typography and spacing to highlight your strengths and experience.</p>
                    </div>
                    <div class="resume-card-footer">
                        <span class="resume-card-meta">PDF Format</span>
                        <a href="/static/assets/documents/resumes/yuans-resume-template.pdf" target="_blank" class="resume-download-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                        </a>
                    </div>
                </div>
            </div>
            
            <div class="resume-tips-container">
                <h3 class="resume-tips-title">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="16" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    Resume Tips for Job Applications
                </h3>
                <div class="resume-tips-grid">
                    <div class="resume-tip-card tip-1">
                        <h4>Structure & Format</h4>
                        <p>Keep your resume to 1-2 pages with clean formatting. Use consistent fonts, bullet points, and adequate white space. Place the most important information at the top. Include your name, contact details, education, skills, work experience, and achievements.</p>
                    </div>
                    <div class="resume-tip-card tip-2">
                        <h4>Content Optimization</h4>
                        <p>Tailor your resume for each job application. Use relevant keywords from the job description. Quantify your achievements with numbers and percentages when possible. Highlight skills that directly relate to the position you're applying for.</p>
                    </div>
                    <div class="resume-tip-card tip-3">
                        <h4>Professional Presentation</h4>
                        <p>Proofread carefully to eliminate errors. Use action verbs to start bullet points. Focus on accomplishments rather than just responsibilities. Include relevant certifications, projects, and technical skills for IT positions.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>`;
    
    return content.replace(match[0], newResumeSection);
  }
  
  return content;
}

// Process each company page
companyPages.forEach(page => {
  const filePath = path.join(companyPagesDir, page);
  
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Add CSS link if needed
    content = addResumeTemplatesCss(content);
    
    // Update resume templates section
    content = updateResumeTemplatesSection(content);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${page} successfully.`);
  } catch (error) {
    console.error(`Error processing ${page}:`, error);
  }
});

console.log('All company pages have been updated.');
