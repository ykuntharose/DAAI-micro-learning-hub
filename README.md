# Learning Hub Website

A static ReactJS website for hosting micro-learning resources for Data Analytics with Python.

## Tech Stack
- **Framework:** React (Vite)
- **Styling:** CSS Modules + Global CSS Variables
- **Routing:** React Router DOM
- **Icons:** Lucide React

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (usually comes with Node.js)

### Installation

1. Clone the repository (if you haven't already):
   ```bash
   git clone <repository-url>
   cd learning-hub-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server:

```bash
npm run dev
```

This will run the app at `http://localhost:5173` (or another port if 5173 is busy). Open this URL in your browser to view the website.

### Building for Production

To build the app for deployment (e.g., GitHub Pages):

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

- `src/components`: Reusable UI components (Navbar, Hero, VideoCard, etc.)
- `src/pages`: Page components (Home, Channel)
- `src/data`: Static data files (videos.js)
- `src/App.jsx`: Main application component with routing setup
