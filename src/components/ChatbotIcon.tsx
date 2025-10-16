import React from 'react';
import { ChatIcon } from './icons.tsx';

const ChatbotIcon = () => (
    <button 
        className="fixed bottom-6 right-6 bg-red-500 text-white p-4 rounded-full shadow-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-110 focus:outline-none z-40" 
        aria-label="Otwórz czat"
        onClick={() => alert('Chatbot wkrótce!')}
    >
        <ChatIcon />
    </button>
);

export default ChatbotIcon;
