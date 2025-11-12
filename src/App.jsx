// App.js
import React from 'react';
import CountdownTimer from './components/CountdownTimer';

const App = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1> Event Countdown</h1>
      <CountdownTimer initialTime={600} /> {/* 10 minutes */}
    </div>
  );
};

export default App;