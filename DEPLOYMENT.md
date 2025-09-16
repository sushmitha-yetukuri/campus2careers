# Campus2Careers - Vercel Deployment Guide

## Project Structure
```
C2C/
├── index.html              # Main landing page
├── templates/              # HTML pages
│   ├── about.html
│   ├── companies.html
│   ├── prep.html
│   └── company_pages/
│       ├── hcl.html
│       └── delloite.html
├── static/                 # Static assets
│   ├── styles/            # CSS files
│   ├── assets/
│   │   ├── documents/     # PDF files
│   │   ├── images/        # Images
│   │   └── logos/         # Company logos
│   └── js/                # JavaScript files
├── scripts/               # Additional JS files
├── vercel.json           # Vercel configuration
└── .vercelignore         # Files to ignore during deployment
```

## Deployment Steps

### Option 1: GitHub Integration (Recommended)
1. Push all changes to your GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" and import your GitHub repository
4. Vercel will auto-detect it as a static site
5. Deploy with default settings

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option 3: Drag & Drop
1. Zip the entire project folder
2. Go to vercel.com and drag the zip file
3. Deploy as static site

## Important Notes
- All PDF files are included in the deployment
- Static files are served from `/static/` path
- The site will be available at: `https://your-project-name.vercel.app`

## PDF Links
After deployment, PDFs will be accessible at:
- `https://your-domain.vercel.app/static/assets/documents/hcl/PYTHON.pdf`
- `https://your-domain.vercel.app/static/assets/documents/hcl/JAVA%20IMPORTANT%20QUESTIONS-2.pdf`
- etc.