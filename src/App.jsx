import React from 'react';
import Home from './components/Home';
import Chatbot from './components/Chatbot';
import './styles/App.css';

function App() {
  return (
    <div className="app-container">
      <Home />
      <Chatbot />
    </div>
  );
}

export default App;
