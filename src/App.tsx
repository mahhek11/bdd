// src/App.tsx
import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import './App.css';

const App: React.FC = () => {
  const [showHeart, setShowHeart] = useState(true);
  const [showMessage, setShowMessage] = useState(false);
  const [showPersonalMsg, setShowPersonalMsg] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [showBalloon, setShowBalloon] = useState(false);
  const [showMessagesPage, setShowMessagesPage] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const fullMessage = `You're the sweetest, most amazing bestfriend! 🌸\nMay your day be filled with joy, laughter, and all your favorite things.\nNever stop shining my cutiepie! ✨`;

  const messages = [
    "Thanks for handling my anger! ✨",
    "Your smile is magic! 😊",
    "You deserve all happiness! 🌈",
    "Never stop shining! 💫",
    "You're incredibly strong! 💪",
    "Your kindness inspires me! 🌸",
    "Dream big, achieve more! 🌟",
    "SORRY for being rude sometimes!😢",
    "I want u to clear upsc and become IAS! ❤️"
  ];

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (showPersonalMsg) {
      let index = 0;
      setTypedText('');
      const timer = setInterval(() => {
        if (index < fullMessage.length) {
          setTypedText(fullMessage.substring(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
          setTimeout(() => setShowBalloon(true), 1000);
        }
      }, 30);
      return () => clearInterval(timer);
    }
  }, [showPersonalMsg]);

  const handleHeartClick = () => {
    setShowHeart(false);
    setTimeout(() => setShowMessage(true), 300);
  };

  const handleButtonClick = () => {
    setShowPersonalMsg(true);
  };

  const handleBalloonClick = () => {
    setShowMessagesPage(true);
  };

  if (showMessagesPage) {
    return (
      <div className="messages-page">
        <h1 className="page-title">For My Dearest Ajju 💖</h1>
        <div className="cards-grid">
          {messages.map((msg, index) => (
            <div className="flip-card" key={index}>
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <svg 
                    viewBox="0 0 100 100" 
                    className="heart-svg"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      d="M50,15 C65,5 85,10 85,25 C85,40 65,50 50,65 C35,50 15,40 15,25 C15,10 35,5 50,15 Z" 
                      fill="#ff6b9d"
                      stroke="#ff9eb1"
                      strokeWidth="2"
                    />
                  </svg>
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
  }

  return (
    <div className="app">
      {showMessage && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          gravity={0.1}
          numberOfPieces={500}
          colors={['#FFB6C1', '#FFDAB9', '#E6E6FA', '#F0FFF0', '#FFFACD']}
        />
      )}

      {showHeart && (
        <div className="heart-container" onClick={handleHeartClick}>
          <div className="heart">❤️</div>
          <p className="click-text">Click</p>
        </div>
      )}

      {showMessage && (
        <div className="message-container">
          <h1 className="birthday-heading">Happy Birthday to Ajju!</h1>
          
          {!showPersonalMsg ? (
            <button className="msg-button" onClick={handleButtonClick}>
              My Msg For U
            </button>
          ) : (
            <>
              <div className="personal-msg">
                <pre className="typing-text">{typedText}</pre>
                
                {showBalloon && (
                  <div className="balloon" onClick={handleBalloonClick}>
                    <div className="balloon-body">🎈</div>
                    <span className="balloon-text">Click me!</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default App;