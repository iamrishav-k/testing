import React, { useState } from 'react';

const AddClassPrompt = ({ onCreate }) => {
  const [useContext, setUseContext] = useState(false);

  return (
    <div>
      <h3>Add Class</h3>
      <label>
        <input
          type="checkbox"
          checked={useContext}
          onChange={() => setUseContext(!useContext)}
        />
        Context
      </label>
      <button onClick={() => onCreate({ useContext })}>Create</button>
    </div>
  );
};

export default AddClassPrompt;
