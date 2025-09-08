# React Authentication Task

A modern Login and Sign-Up application built with React, Vite, and Tailwind CSS.

## Features

- **Login Screen**: Clean and minimalist design with username and password fields
- **Sign-Up Screen**: Two-column layout with comprehensive form fields
- **Form Validation**: Real-time validation for all input fields
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Reusable Components**: Modular Input and Button components
- **Routing**: Smooth navigation between Login and Sign-Up screens

## Validation Rules

- **Name**: Only alphabets allowed
- **Username**: Alphanumeric values with special characters
- **Password**: Alphanumeric values with special characters (must be different from username)
- **Confirm Password**: Must match the password
- **Email**: Valid email format (like Google email)
- **Phone**: Country code and phone number format (e.g., +1234567890)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Input.jsx          # Reusable input component with validation
│   ├── Button.jsx         # Reusable button component
│   ├── Login.jsx          # Login screen component
│   └── SignUp.jsx         # Sign-up screen component
├── utils/
│   └── validation.js      # Validation utility functions
├── App.jsx                # Main app component with routing
└── main.jsx               # Application entry point
```

## Technologies Used

- **React 19** - Modern React with latest features
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server (replaces deprecated Create React App)

## Why Vite?

This project uses **Vite** instead of Create React App because:
- **Faster** - Lightning-fast development server and build times
- **Hot Module Replacement (HMR)** - Instant updates during development
- **Modern** - Built for modern JavaScript and ES modules
- **Better Tooling** - Superior development experience
- **Create React App is deprecated** - Vite is the recommended modern alternative