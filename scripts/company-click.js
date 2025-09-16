/**
 * This script adds click functionality to company cards
 * so users can click anywhere on the card to navigate to the company page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Get all company cards
    const companyCards = document.querySelectorAll('.company-card');
    
    companyCards.forEach(card => {
        // Make the entire card clickable
        card.addEventListener('click', function(e) {
            // Only trigger if the click wasn't on a button or link
            if (!e.target.closest('button') && !e.target.closest('a')) {
                // Find the view more button's link
                const viewMoreLink = this.querySelector('.actions a');
                
                if (viewMoreLink) {
                    // Open link in new tab
                    window.open(viewMoreLink.getAttribute('href'), '_blank', 'noopener,noreferrer');
                } else {
                    // Fallback: construct URL from company name
                    const companyName = this.querySelector('h3').textContent.trim().toLowerCase();
                    let pageUrl;
                    
                    // Handle special cases
                    switch(companyName) {
                        case 'deloitte':
                            pageUrl = '/templates/company_pages/delloite.html';
                            break;
                        case 'tech mahindra':
                            pageUrl = '/templates/company_pages/tech_mahindra.html';
                            break;
                        default:
                            // Convert spaces to underscores for URL
                            const urlName = companyName.replace(/\s+/g, '_');
                            pageUrl = `/templates/company_pages/${urlName}.html`;
                    }
                    
                    // Open in new tab
                    window.open(pageUrl, '_blank', 'noopener,noreferrer');
                }
            }
        });
        
        // Add cursor pointer style to show it's clickable
        card.style.cursor = 'pointer';
        
        // Add a title attribute for better accessibility
        const companyName = card.querySelector('h3').textContent.trim();
        card.setAttribute('title', `View details for ${companyName}`);
        
        // Add focus state for keyboard navigation
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', function(e) {
            // Navigate on Enter or Space key
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const viewMoreLink = this.querySelector('.actions a');
                if (viewMoreLink) {
                    // Open in new tab
                    window.open(viewMoreLink.getAttribute('href'), '_blank', 'noopener,noreferrer');
                } else {
                    // Simulate a click on this card
                    this.click();
                }
            }
        });
    });
});
