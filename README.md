# Propele Website

A modern website built from Figma designs using Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
website/
├── app/
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/
│   ├── ui/            # Reusable UI components (shadcn/ui)
│   ├── About.tsx      # About section
│   ├── AnimatedDiagram.tsx
│   ├── CursorCircle.tsx
│   ├── DesignPage.tsx
│   ├── DevelopmentPage.tsx
│   ├── GetInTouch.tsx
│   ├── IdeationPage.tsx
│   ├── MaintenancePage.tsx
│   ├── Navbar.tsx
│   ├── ScalingPage.tsx
│   └── Services.tsx
└── public/
    └── images/        # Static assets (texture.png, logo.png)
```

## Assets Needed

The following assets need to be added to `public/images/`:

1. **texture.png** - Texture overlay image used throughout the site
   - Hash: `16207ad18679a1184c21e5e0f79b37cc74981f77.png`
   - Used in: Hero, About, Services, and other sections

2. **logo.png** - Propele logo
   - Hash: `b4dd49db436939d329d8c1da8607bc5168e90037.png`
   - Used in: Navbar

You can extract these from your Figma design or use placeholder images.

## Features

- ✨ Modern, animated hero section
- 🎨 Interactive service cards
- 📱 Fully responsive design
- ⚡ Smooth animations and transitions
- 🎯 Scroll snap sections
- 💫 3D hover effects

## Build

To create a production build:

```bash
npm run build
npm start
```

## Deployment for cPanel

The website has been configured for static export and is ready to deploy on cPanel.

### Quick Deploy

1. **Static export is ready** - The `out` directory contains all static files
2. **ZIP file created** - `website-deploy.zip` (1.1MB) is ready for upload
3. **Upload to cPanel**:
   - Log in to cPanel
   - Go to File Manager
   - Navigate to `public_html`
   - Upload `website-deploy.zip`
   - Extract it in `public_html`
   - All files from `out` directory should be in `public_html`

### Detailed Instructions

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete step-by-step deployment instructions.

### Files for Deployment

- **`out/`** - Contains all static files (upload everything inside this folder)
- **`website-deploy.zip`** - ZIP archive ready for upload (1.1MB)
- **`DEPLOYMENT.md`** - Complete deployment guide

## License

This project includes components from [shadcn/ui](https://ui.shadcn.com/) used under [MIT license](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md).
