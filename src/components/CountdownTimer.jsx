// components/CountdownTimer.js
import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ initialTime }) => {
  const [timeRemainingInSeconds, setTimeRemainingInSeconds] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(true);

  // Format seconds into MM:SS
  const formatTime = (seconds) => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  useEffect(() => {
    let intervalId;

    if (isRunning && timeRemainingInSeconds > 0) {
      intervalId = setInterval(() => {
        setTimeRemainingInSeconds((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [isRunning, timeRemainingInSeconds]);

  // Stop timer when it hits zero
  useEffect(() => {
    if (timeRemainingInSeconds === 0) {
      setIsRunning(false);
    }
  }, [timeRemainingInSeconds]);

  return (
    <div>
      <h2 style={{ fontSize: '3rem', margin: '1rem 0' }}>
        {formatTime(timeRemainingInSeconds)}
      </h2>
      <button onClick={() => setIsRunning((prev) => !prev)}>
        {isRunning ? 'Pause' : 'Resume'}
      </button>
    </div>
  );
};

export default CountdownTimer;