# Voice-to-Form

A modern web app that lets users fill out forms using their voice. Built with React, Vite, and Tailwind CSS.

## Features
- Voice input for form fields using the browser's Speech Recognition API
- Accessible, fast, and accurate form filling
- Beautiful, responsive UI
- Demo and universal service application forms

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- npm

### Installation
1. Clone the repository:
   ```sh
   git clone <https://github.com/muleseifu/voice-to-form.git>
   ```
2. Navigate to the frontend folder:
   ```sh
   cd voice-to-form/frontend
   ```
3. Install dependencies:
   ```sh
   npm install
   ```

### Running the App
Start the development server:
```sh
npm run dev
```
Open your browser and go to `http://localhost:5173` (or the port shown in your terminal).

## Usage
- Click the microphone button to start voice input.
- Focus on any input field and speak to fill it with your voice.
- Submit the form as usual.

## Project Structure
```
voice-to-form/
  frontend/
    src/
      components/
        FillingForm.jsx
        Home.jsx
      App.jsx
      main.jsx
      index.css
    public/
    package.json
    vite.config.js
    README.md
```

## Technologies Used
- React
- Vite
- Tailwind CSS
- Speech Recognition API

## License
MIT

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
