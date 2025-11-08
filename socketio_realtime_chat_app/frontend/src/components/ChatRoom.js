import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

const ChatRoom = ({ username }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on('chatMessage', (data) => {
      setMessages((prev) => [...prev, data]);
    });
    return () => socket.off('chatMessage');
  }, []);

  const sendMessage = () => {
    if (message.trim() !== '') {
      const msgData = { user: username, text: message };
      socket.emit('chatMessage', msgData);
      setMessage('');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>Welcome, {username}!</h2>
      <div style={{ border: '1px solid #ccc', height: '300px', overflowY: 'scroll', padding: '10px' }}>
        {messages.map((m, i) => (
          <p key={i}><strong>{m.user}:</strong> {m.text}</p>
        ))}
      </div>
      <div style={{ marginTop: '10px' }}>
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ width: '70%' }}
        />
        <button onClick={sendMessage} style={{ marginLeft: '10px' }}>Send</button>
      </div>
    </div>
  );
};

export default ChatRoom;
