import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// StrictMode is left off on purpose: it mounts effects twice in dev, which would
// replay the one-shot entrance animations.
createRoot(document.getElementById('root')).render(<App />);
