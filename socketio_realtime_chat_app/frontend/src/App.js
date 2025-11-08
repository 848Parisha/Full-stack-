import React, { useState } from 'react';
import ChatRoom from './components/ChatRoom';

function App() {
  const [username, setUsername] = useState('');
  const [isJoined, setIsJoined] = useState(false);

  const handleJoin = () => {
    if (username.trim() !== '') {
      setIsJoined(true);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      {!isJoined ? (
        <div>
          <h2>Join the Chat</h2>
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={handleJoin} style={{ marginLeft: '10px' }}>Join</button>
        </div>
      ) : (
        <ChatRoom username={username} />
      )}
    </div>
  );
}

export default App;
