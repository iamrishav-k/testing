import React from 'react';

const AddUserPrompt = ({ onCreate }) => {
  return (
    <div>
      <h3>Add User</h3>
      <button onClick={onCreate}>Create</button>
    </div>
  );
};

export default AddUserPrompt;
