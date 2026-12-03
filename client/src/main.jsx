import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './wasted.css';

// Entry point of the React app. BrowserRouter lets App.jsx pick the screen from the address bar,
// and wasted.css (our design system) is loaded once for every screen.
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
