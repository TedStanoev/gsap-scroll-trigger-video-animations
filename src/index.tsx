
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

gsap.registerPlugin(ScrollTrigger);

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
