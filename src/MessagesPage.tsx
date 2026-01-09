// src/MessagesPage.tsx
import React from 'react';
import './MessagesPage.css';

const messages = [
  "You light up every room you enter! ✨",
  "Your smile is my favorite thing! 😊",
  "You deserve all the happiness in the world! 🌈",
  "Never stop being your amazing self! 💫",
  "You're stronger than you know! 💪",
  "Your kindness inspires everyone around you! 🌸",
  "Dream big — you can achieve anything! 🌟",
  "You make the world a better place! 🌍",
  "I'm so grateful to have you in my life! ❤️"
];

const MessagesPage: React.FC = () => {
  return (
    <div className="messages-page">
      <h1 className="page-title">For My Dearest Ajju 💖</h1>
      <div className="cards-grid">
        {messages.map((msg, index) => (
          <div className="flip-card" key={index}>
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="heart">❤️</div>
              </div>
              <div className="flip-card-back">
                <p>{msg}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessagesPage;