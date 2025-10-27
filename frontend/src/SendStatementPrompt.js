import React, { useState } from 'react';

const SendStatementPrompt = ({ onSend }) => {
  const [selectedOption, setSelectedOption] = useState('launched');

  return (
    <div>
      <h3>Send Statement</h3>
      <div>
        <label>
          <input
            type="radio"
            value="launched"
            checked={selectedOption === 'launched'}
            onChange={() => setSelectedOption('launched')}
          />
          Launched
        </label>
      </div>
      <div>
        <label>
          <input
            type="radio"
            value="experienced"
            checked={selectedOption === 'experienced'}
            onChange={() => setSelectedOption('experienced')}
          />
          Experienced
        </label>
      </div>
      <div>
        <label>
          <input
            type="radio"
            value="submitted"
            checked={selectedOption === 'submitted'}
            onChange={() => setSelectedOption('submitted')}
          />
          Submitted
        </label>
      </div>
      <button onClick={() => onSend(selectedOption)}>Send</button>
    </div>
  );
};

export default SendStatementPrompt;
