// Function to initialize the alumni experiences tabs
function initAlumniExperiences() {
    const tabs = document.querySelectorAll('.alumni-tab');
    const contents = document.querySelectorAll('.experience-content');
    
    // Add click event to each tab
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            const targetContent = document.getElementById(tab.getAttribute('data-target'));
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // Set first tab as active by default
    if (tabs.length > 0) {
        tabs[0].click();
    }
}

// Initialize when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize if alumni experiences section exists
    if (document.getElementById('alumni-experience')) {
        initAlumniExperiences();
    }
});
