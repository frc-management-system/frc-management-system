import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { TApi } from './types';

declare global {
  interface Window {
    api: TApi;
  }
}

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
