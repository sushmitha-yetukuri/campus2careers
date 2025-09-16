# Campus2Careers - Student Placement Dashboard

A modern, responsive landing page for a student-friendly placement dashboard built with pure HTML, CSS, and JavaScript (no frameworks).

## 🚀 How to Run

Since routing has been removed, this application now works as static HTML files:

1. **Local Development**: Simply open `index.html` in your web browser
2. **Live Server**: Use any static file server (like Live Server extension in VS Code)
3. **Deployment**: Deploy to any static hosting service (Vercel, Netlify, GitHub Pages, etc.)

## 📁 Project Structure

```
C2C/
├── index.html              # Main landing page
├── templates/              # Page templates
│   ├── companies.html      # Companies overview
│   ├── about.html          # About page
│   ├── prep.html           # Preparation materials
│   ├── index.html          # Alternative index (can be removed)
│   └── company_pages/      # Individual company pages
│       ├── accenture.html
│       ├── capgemini.html
│       ├── cognizant.html
│       ├── delloite.html
│       ├── hcl.html
│       ├── tcs.html
│       └── tech_mahindra.html
├── static/                 # Static assets
│   ├── styles/            # CSS files
│   ├── assets/            # Images and documents
│   └── js/                # JavaScript files
└── scripts/               # Additional scripts
```

## 🎨 Design Features

### Color Scheme
- **Background**: Pure White (#ffffff)
- **Primary Accent**: Dark Blue (#1A237E)
- **Secondary Accent**: Sky Blue (#2196F3)
- **Text**: Dark Gray (#212121)

### Layout Components

#### 🔷 AppBar (Navigation)
- Fixed top navigation with sticky scroll effect
- Responsive hamburger menu for mobile
- Smooth scroll navigation
- Brand logo: "Campus2Campus"
- Menu items: Home, Companies, Placement Records, Prep Material, About

#### 🔷 Hero Section
- **Main Heading**: "Your One-Stop Destination for All Campus Placements"
- Large Poppins font (3rem) with fade-in animation
- Dark blue bold text with subtle animations

#### 🔷 Company Strip
- Horizontal scrolling marquee of company logos
- Features companies: Deloitte, Accenture, TCS, HCL Tech, Capgemini, Tech Mahindra, Cognizant
- Infinite left-to-right scroll with pause on hover
- Hover effects with scale animation and glow
- Blue separator line underneath

#### 🔷 3D Interactive Stats Cards
- CSS 3D flip cards showing placement statistics
- **Stats displayed**:
  - Highest Package: ₹45L
  - Partner Companies: 50+
  - Total Offers: 2500+
- Hover to flip and reveal additional details
- Keyboard accessible (Enter/Space to flip)

## 🌀 Animations & Interactivity

### CSS Animations
- **Fade-in from top**: Hero heading with staggered timing
- **Infinite scroll**: Company logos with smooth animation
- **3D flip effect**: Statistics cards with perspective
- **Particle background**: Floating animated particles
- **Hover effects**: Lift, glow, and scale transformations

### JavaScript Features
- **Responsive navigation**: Mobile hamburger menu
- **Smooth scrolling**: Navigation link interactions
- **Particle system**: Dynamic background particles
- **Scroll effects**: Navbar transparency and parallax
- **Performance optimization**: Animation pausing when tab not visible
- **Accessibility**: Keyboard navigation and reduced motion support

## 🧪 Accessibility & Performance

### Accessibility Features
- Alt text for all company logos
- Keyboard navigation support
- Focus indicators for interactive elements
- ARIA labels for screen readers
- High contrast mode support
- Reduced motion preferences respected

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 480px (mobile)
- Flexible grid layouts
- Optimized touch targets
- Scalable typography

### Performance Optimizations
- Pure CSS animations (no JavaScript animation libraries)
- Optimized SVG logos
- Debounced resize handlers
- Efficient particle system
- Minimal DOM manipulation

## 📁 File Structure

```
C2C/
├── index.html          # Main HTML structure
├── styles.css          # All CSS styling and animations
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
└── assets/
    └── logos/          # Company logo assets
        ├── deloitte.png
        ├── accenture.png
        ├── tcs.png
        ├── hcl.png
        ├── capgemini.png
        ├── techmahindra.png
        └── cognizant.png
```

## 🚀 Getting Started

1. Clone or download the project files
2. Open `index.html` in a modern web browser
3. No build process or dependencies required!

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📱 Mobile Responsive

The design is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎯 Future Enhancements

- Additional sections (Companies, Placement Records, etc.)
- Dark mode toggle
- More interactive elements
- Backend integration for dynamic data
- Progressive Web App (PWA) features

## 🔧 Customization

The design uses CSS custom properties (variables) for easy theming:

```css
:root {
    --primary-blue: #1A237E;
    --secondary-blue: #2196F3;
    --accent-blue: #00B0FF;
    --white: #ffffff;
    --dark-gray: #212121;
}
```

Simply modify these values to change the color scheme throughout the site.

---

**Built with ❤️ using pure HTML, CSS, and JavaScript**