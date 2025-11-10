# Portfolio Website - React Version

This is a React conversion of your original HTML/CSS/JavaScript portfolio website.

## Features

- **Loading Screen Animation**: Animated loading screen with falling elements
- **Smooth Navigation**: Fixed header with smooth scrolling to sections
- **Typing Animation**: Dynamic typing effect for job titles
- **Responsive Design**: Mobile-friendly layout
- **Interactive Elements**: Hover effects and animations
- **Contact Form**: Functional contact form with state management
- **Back to Top Button**: Appears when scrolling down

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd portfolioWebsite02
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit `http://localhost:3000`

### Building for Production

To create a production build:
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── LoadingScreen.js    # Animated loading screen
│   ├── Header.js           # Navigation header
│   ├── Home.js             # Hero section with typing animation
│   ├── About.js            # About section
│   ├── Projects.js         # Projects showcase
│   ├── Services.js         # Services section
│   ├── Contact.js          # Contact form
│   ├── Footer.js           # Footer with links
│   └── BackToTop.js        # Scroll to top button
├── App.js                  # Main app component
├── index.js               # React entry point
└── index.css              # Global styles
```

## Key React Features Used

- **useState & useEffect**: For state management and side effects
- **Component-based Architecture**: Modular, reusable components
- **Event Handling**: React event handlers for interactions
- **Conditional Rendering**: Dynamic content based on state
- **Form Handling**: Controlled components for form inputs

## Customization

- Update personal information in the components
- Replace placeholder images in the `public` folder
- Modify colors and styling in `index.css`
- Add your actual project links and GitHub URLs

## Original vs React Version

### What's Converted:
- ✅ All HTML sections → React components
- ✅ CSS styling → Maintained in index.css
- ✅ JavaScript functionality → React hooks and state
- ✅ Animations and interactions → React-based
- ✅ Form handling → Controlled components
- ✅ Navigation → React event handlers

### Benefits of React Version:
- Better code organization and maintainability
- Reusable components
- State management for dynamic content
- Better development experience with hot reloading
- Easier to extend and add new features