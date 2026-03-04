## Tic Tac Toe (React + Vite)

This project is a **Tic Tac Toe game** built with **React** and **Vite**.  
It is part of your learning path from Udemy and demonstrates how to structure a small interactive game using modern frontend tools.

### Technologies Used

- **React 19**:  
  - Component-based UI  
  - State management with React hooks (`useState`, etc.)

- **Vite (Rolldown Vite)**:  
  - Fast development server with hot module replacement (HMR)  
  - Optimized production build

- **JavaScript (ES Modules)**:  
  - Modern JS syntax with native ES module support

- **ESLint**:  
  - Uses `eslint` with `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, and `globals`  
  - Helps keep the codebase consistent and catch common issues early

### Getting Started

From the `tic-tac-toe` folder:

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173/`) in your browser.

### Available Scripts

- **`npm run dev`**: Starts the development server with hot reload.  
- **`npm run build`**: Builds the app for production into the `dist` folder using Vite.  
- **`npm run preview`**: Serves the production build locally to test it.  
- **`npm run lint`**: Runs ESLint on the project to check for code quality issues.

### Project Structure (Main Parts)

- `src/main.jsx`: Entry point that mounts the React app.  
- `src/App.jsx`: Main application component (where the Tic Tac Toe UI and logic will live).  
- `src/App.css` and `src/index.css`: Styles for the application.  
- `public/` and `vite.config.js`: Vite configuration and static assets.

### Learning Goals

- Practice building a small game with React components and state.  
- Use Vite as a modern, fast development environment.  
- Get comfortable with basic tooling: npm scripts, ESLint, and project structure.
