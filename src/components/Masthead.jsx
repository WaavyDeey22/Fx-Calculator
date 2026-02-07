import React, { useState, useEffect } from 'react';

function Masthead() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(new Date().toLocaleDateString('en-US', options));
  }, []);

  return (
    <div className="masthead">
      <div className="masthead-top">
        <span className="edition">Professional Edition</span>
        <span className="date">{currentDate}</span>
      </div>
      <h1 className="title">THE TRADER'S<br />CALCULATOR</h1>
      <div className="subtitle">Position Sizing & Risk Management Daily</div>
    </div>
  );
}

export default Masthead;
