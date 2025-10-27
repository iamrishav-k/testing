import React from 'react';
import { Rnd } from 'react-rnd';

const style = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'solid 1px #ddd',
  background: '#f0f0f0',
  padding: '10px',
  boxSizing: 'border-box',
};

const DraggableSection = ({ children, onDrop, width = 200, height = 200 }) => {
  const handleDrop = (e, data) => {
    if (onDrop) {
      onDrop(data);
    }
  };

  return (
    <Rnd
      style={style}
      default={{
        x: 0,
        y: 0,
        width: width,
        height: height,
      }}
      minWidth={50}
      minHeight={50}
      bounds="parent"
      onDragStop={handleDrop}
    >
      {children}
    </Rnd>
  );
};

export default DraggableSection;
