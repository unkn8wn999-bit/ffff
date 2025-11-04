# Venice Restaurant - GTA San Andreas Themed Website

## Overview

Venice Restaurant is a static restaurant website built with vanilla HTML, CSS, and JavaScript. The project showcases a multi-page restaurant site with a GTA San Andreas-themed aesthetic featuring a sunset cityscape background. It includes five main pages: Home, Menu, About, Contact, and Booking. The site emphasizes visual appeal through scroll animations, custom GTA-style fonts (Pricedown, Bank Gothic), and a vibrant yellow/pink color scheme inspired by GTA San Andreas.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- Pure HTML5, CSS3, and vanilla JavaScript
- No frontend frameworks or build tools
- AOS (Animate On Scroll) library for scroll animations
- Feather Icons for UI elements

**Design Patterns:**
- Multi-page architecture with shared components (navigation, footer)
- CSS custom properties (CSS variables) for theming
- Mobile-first responsive design approach
- Component-based CSS architecture (separate files for global styles, components, and page-specific styles)

**Styling System:**
- Global styles (`globalStyles.css`) define color scheme and base typography
- Component styles (`components.css`) for reusable UI elements like navigation
- Page-specific stylesheets (`home.css`, `menu.css`, `about.css`)
- Reset stylesheet (`reset.css`) for cross-browser consistency
- Custom GTA San Andreas color palette:
  - Yellow/Orange (#ffa500) for primary text and accents
  - Pink (#ff6ead) for buttons and highlights
  - Dark overlay backgrounds with yellow/orange borders

**Custom Fonts:**
- **Pricedown Bl**: Iconic GTA font from cdnfonts.com used for main headings, navigation, buttons, and major UI text elements
- **Bank Gothic**: Used for secondary headings and some UI elements
- Raleway: Body text and paragraphs
- All fonts loaded via CDN (@font-face declarations)

**Visual Effects:**
- Fixed background image with blur effect (`gta-sa-bg.webp`) - GTA San Andreas sunset cityscape
- Dark overlay for readability
- Scroll-triggered animations via AOS library
- Mobile-responsive hamburger navigation with overlay
- Text-shadow effects with golden/orange glow on headings and key elements
- Gradient backgrounds on cards, buttons, and interactive elements
- Smooth hover animations with scale and glow effects

**Menu Data System:**
- CSV parsing utility (`menu-data.js`) for dynamic menu content
- Client-side data processing and rendering
- Support for categorized menu items with allergen information
- Conditional rendering based on "Activo/Active" status

**Image Gallery System:**
- Lightbox/modal for viewing menu images in full screen (`image-gallery.js`, `image-gallery.css`)
- Click-to-enlarge functionality on menu images
- Navigation between images with prev/next buttons
- Keyboard support (arrow keys for navigation, ESC to close)
- Click outside to close
- GTA-themed styling with golden borders and glow effects
- Smooth zoom-in animations
- Hover effects showing "Click para ampliar" text overlay
- Responsive design for mobile and desktop

### Navigation Component

**Problem:** Provide consistent navigation across all pages with mobile responsiveness

**Solution:** Shared navigation markup with JavaScript-powered mobile menu
- Desktop: Horizontal navigation bar
- Mobile: Hamburger icon triggering slide-in menu with background overlay
- Event-driven menu open/close with body scroll lock

**Alternatives Considered:** Server-side includes or templating - rejected in favor of simplicity for static hosting

### Deployment Strategy

**Problem:** Host static site with form functionality

**Solution:** Netlify deployment
- Static file hosting
- Netlify Forms for contact/booking functionality
- Custom domain support
- Automated deployments from repository

**Pros:** Simple, free tier available, built-in form handling
**Cons:** Vendor lock-in for form features

## External Dependencies

### Third-Party Libraries

1. **AOS (Animate On Scroll)**
   - CDN: `https://unpkg.com/aos@next/dist/aos.css`
   - Purpose: Scroll-triggered animations
   - Configuration: 200px offset, 400ms duration, fade-up effects

2. **Feather Icons**
   - Implementation: Inline SVG icons
   - Usage: Navigation menu, close buttons, UI elements

3. **Google Fonts**
   - Fonts: Poppins (500, 600 weights), Raleway (400, 500, 600 weights)
   - Purpose: Typography system

### Development Server

- Python HTTP server (`server.py`)
- Port: 5000
- Features:
  - Proper MIME types for JavaScript files
  - Socket reuse enabled (ReuseAddrTCPServer) to prevent port conflicts
  - Binds to 0.0.0.0 for Replit compatibility
- Purpose: Local development and production serving

### Hosting Platform

**Netlify**
- Static site hosting
- Form submission handling (contact and booking pages)
- Custom domain: `shaif-s-cuisine.netlify.app`
- Deployment: Git-based continuous deployment

### Asset Sources

- Icons: Flat icons and Feather Icons
- Illustrations: Storyset (https://storyset.com/)
- UI Design: Figma
- Background: GTA San Andreas themed cityscape (sunset aerial shot)
- Fonts: Pricedown (GTA font) and Bank Gothic from web font sources

### No Backend Services

This is a purely static website with no backend API, database, or server-side processing. All functionality is client-side except for form submissions handled by Netlify's form service.

## Recent Changes (November 2025)

### EU Cookie Consent Banner
- Added cookie consent banner on all pages (`cookies.js`, `cookies.css`)
- LocalStorage-based persistence - consent saved across all pages
- User choice persists, banner only shows once
- Links to privacy policy page
- GTA-themed styling consistent with site design

### Privacy Policy Page
- New `privacy.html` page with comprehensive privacy policy
- Covers data collection, cookies, user rights, and contact information
- GTA-styled design matching the rest of the site

### Enhanced Visual Effects
- Applied Pricedown Bl font across all major headings, navigation, and buttons
- Added text-shadow glow effects (golden/orange) to key elements
- Implemented gradient backgrounds on interactive elements
- Hover animations with scale and glow effects

### Scroll-to-Top Button
- Added floating scroll-to-top button on homepage only
- GTA-themed styling with arrow icon
- Smooth scroll behavior
- Appears after scrolling down

### Image Gallery Feature
- Lightbox modal for menu images
- Full-screen image viewing
- Keyboard and mouse navigation
- Touch-friendly for mobile devices
- Consistent GTA aesthetic with golden glows