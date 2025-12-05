import React from 'react';
import Home from './components/Home';
import Chatbot from './components/Chatbot';
import { AppProvider } from './context/AppContext';
import './styles/App.css';

function App() {
  return (
    <AppProvider>
      <div className="app-container">
        <Home />
        <Chatbot />
      </div>
    </AppProvider>
  );
}

export default App;
