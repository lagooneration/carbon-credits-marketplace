import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { useAppContext } from '../context/AppContext';
import { calculateTotalStats, ITEM_CONFIG, ITEM_TYPES } from '../utils/GameLogic';
import './Chatbot.css';

// NOTE: For the chatbot to work, you need to:
// 1. Create a .env file in the project root
// 2. Add your Gemini API key: VITE_GEMINI_API_KEY=your_api_key_here
// 3. Get your API key from: https://makersuite.google.com/app/apikey

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            text: "Hello! I'm here to help you with your carbon credits journey. I can answer questions about your planted items, revenue, carbon impact, and more. How can I assist you today?"
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Get app context
    const { plantedItems, activeSection } = useAppContext();

    // Initialize Gemini API
    const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    // Focus input when chat opens
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        const userMessage = inputValue.trim();
        setInputValue('');

        // Add user message to chat
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setIsLoading(true);

        try {
            // Check if API key is configured
            if (!import.meta.env.VITE_GEMINI_API_KEY) {
                throw new Error('API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.');
            }

            // Generate response using Gemini API
            const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

            // Calculate current stats
            const stats = calculateTotalStats(plantedItems);

            // Build detailed context about planted items
            let itemsBreakdown = '';
            if (plantedItems.length > 0) {
                const treesCount = stats.itemCounts[ITEM_TYPES.TREE];
                const solarCount = stats.itemCounts[ITEM_TYPES.SOLAR];
                const windCount = stats.itemCounts[ITEM_TYPES.WIND];

                itemsBreakdown = `\nCurrent planted items:
- Trees: ${treesCount} (${treesCount * ITEM_CONFIG[ITEM_TYPES.TREE].carbonCreditsPerYear} kg CO₂/year, $${treesCount * ITEM_CONFIG[ITEM_TYPES.TREE].currencyPerYear}/year revenue)
- Solar Panels: ${solarCount} (${solarCount * ITEM_CONFIG[ITEM_TYPES.SOLAR].carbonCreditsPerYear} kg CO₂/year, $${solarCount * ITEM_CONFIG[ITEM_TYPES.SOLAR].currencyPerYear}/year revenue)
- Wind Turbines: ${windCount} (${windCount * ITEM_CONFIG[ITEM_TYPES.WIND].carbonCreditsPerYear} kg CO₂/year, $${windCount * ITEM_CONFIG[ITEM_TYPES.WIND].currencyPerYear}/year revenue)

Total Statistics:
- Total Items: ${plantedItems.length}
- Total CO₂ Offset: ${stats.totalCarbonCredits} kg/year
- Total Revenue: $${stats.totalCurrency}/year
- Total Investment: $${stats.totalCost}`;
            } else {
                itemsBreakdown = '\nThe user has not planted any items yet.';
            }

            // Get section context
            const sectionContext = {
                'landing': 'The user is on the landing page.',
                'methods': 'The user is viewing renewable methods (trees, solar panels, wind turbines).',
                'map': 'The user is on the interactive map where they can plant items.',
                'vendors': 'The user is viewing vendors and budget information.'
            };

            // Create context about the carbon credits marketplace
            const context = `You are a helpful assistant for a Carbon Credits Marketplace platform called "Citizen Corrects". 
This is an interactive application where users can plant trees, solar panels, and wind turbines on a map to generate carbon credits and revenue.

CURRENT APP STATE:
- Current Section: ${sectionContext[activeSection] || 'Unknown section'}
${itemsBreakdown}

ITEM INFORMATION:
- Tree: Costs $${ITEM_CONFIG[ITEM_TYPES.TREE].cost}, generates ${ITEM_CONFIG[ITEM_TYPES.TREE].carbonCreditsPerYear} kg CO₂/year, earns $${ITEM_CONFIG[ITEM_TYPES.TREE].currencyPerYear}/year
- Solar Panel: Costs $${ITEM_CONFIG[ITEM_TYPES.SOLAR].cost}, generates ${ITEM_CONFIG[ITEM_TYPES.SOLAR].carbonCreditsPerYear} kg CO₂/year, earns $${ITEM_CONFIG[ITEM_TYPES.SOLAR].currencyPerYear}/year
- Wind Turbine: Costs $${ITEM_CONFIG[ITEM_TYPES.WIND].cost}, generates ${ITEM_CONFIG[ITEM_TYPES.WIND].carbonCreditsPerYear} kg CO₂/year, earns $${ITEM_CONFIG[ITEM_TYPES.WIND].currencyPerYear}/year

PLATFORM FEATURES:
- Interactive map for planting renewable energy items
- Real-time statistics tracking (CO₂ offset, revenue, investment)
- 3D forest visualization for planted trees
- Vendor marketplace for purchasing items
- Carbon credit generation and tracking

IMPORTANT: Keep your response concise and limited to around 100 words. Use the current app state to provide personalized, relevant answers. If the user asks about their stats, revenue, or items, use the actual numbers from their current state above.

User question: ${userMessage}`;

            const result = await model.generateContent(context);
            const response = await result.response;
            const botText = response.text();

            // Add bot response to chat
            setMessages(prev => [...prev, { role: 'bot', text: botText }]);
        } catch (error) {
            console.error('Error generating response:', error);
            console.error('Error details:', error.message, error.stack);

            let errorMessage = 'Sorry, I encountered an error. Please try again.';

            if (error.message.includes('API key')) {
                errorMessage = 'API key not configured. Please add your Gemini API key to the .env file as VITE_GEMINI_API_KEY.';
            }

            setMessages(prev => [...prev, {
                role: 'bot',
                text: errorMessage
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="chatbot-container">
            {/* Floating Chat Button */}
            <button
                className={`chat-toggle-btn ${isOpen ? 'open' : ''}`}
                onClick={toggleChat}
                aria-label="Toggle chat"
            >
                {isOpen ? (
                    // Close icon
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                ) : (
                    // Chat icon
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                )}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="chat-window">
                    {/* Chat Header */}
                    <div className="chat-header">
                        <div className="chat-header-content">
                            <div className="chat-avatar">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                                    <line x1="9" y1="9" x2="9.01" y2="9" />
                                    <line x1="15" y1="9" x2="15.01" y2="9" />
                                </svg>
                            </div>
                            <div>
                                <h3>Carbon Credits Assistant</h3>
                                <p className="chat-status">Online</p>
                            </div>
                        </div>
                    </div>

                    {/* Messages Container */}
                    <div className="chat-messages">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`message ${message.role === 'user' ? 'user-message' : 'bot-message'}`}
                            >
                                <div className="message-bubble">
                                    {message.text}
                                </div>
                            </div>
                        ))}

                        {/* Loading Indicator */}
                        {isLoading && (
                            <div className="message bot-message">
                                <div className="message-bubble loading">
                                    <div className="typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="chat-input-container">
                        <input
                            ref={inputRef}
                            type="text"
                            className="chat-input"
                            placeholder="Type your message..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={isLoading}
                        />
                        <button
                            className="send-btn"
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim() || isLoading}
                            aria-label="Send message"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Chatbot;
