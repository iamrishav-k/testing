import React, { useState } from 'react';
import GridLayout from 'react-grid-layout';
import Modal from './Modal';
import SendStatementPrompt from './SendStatementPrompt';
import AddClassPrompt from './AddClassPrompt';
import AddUserPrompt from './AddUserPrompt';
import { onDropFunction } from './scripts/index';

// Import react-grid-layout css
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const OrgSection = () => {
  // State for modals
  const [showSendStatement, setShowSendStatement] = useState(false);
  const [showAddClass, setShowAddClass] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Correctly nested mock data
  const orgs = [
    {
      name: 'Org A',
      classes: [
        {
          name: 'Class A1',
          users: [{ name: 'User A1.1', products: [{ name: 'Product A1.1.1' }] }],
          products: [{ name: 'Product A1.2' }],
        },
      ],
      users: [{ name: 'User A2', products: [{ name: 'Product A2.1' }] }],
      products: [{ name: 'Product A3' }],
    },
  ];

  // Handlers for prompts
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setShowSendStatement(true);
  };

  const handleSendStatement = (option) => {
    console.log(`Sending statement for ${selectedProduct.name} with option: ${option}`);
    setShowSendStatement(false);
  };

  const handleAddClass = (data) => {
    console.log('Creating class with data:', data);
    setShowAddClass(false);
  };

  const handleAddUser = () => {
    console.log('Creating user');
    setShowAddUser(false);
  };

  const onDrop = (layout, item, e) => {
    const target = e.target.closest('.react-grid-item');
    if (target && item.i !== target.id) {
      if (window.confirm(`Drop ${item.i} into ${target.id}?`)) {
        onDropFunction({ item, target: target.id });
      }
    }
  };

  // Recursive rendering function
  const renderSections = (items, prefix) => {
    const layout = items.map((item, index) => ({
      i: `${prefix}-${item.name}`,
      x: index % 4,
      y: Math.floor(index / 4),
      w: 1,
      h: 1,
    }));

    return (
      <GridLayout className="layout" layout={layout} cols={4} rowHeight={150} width={1200} onDrop={onDrop} isDroppable={true}>
        {items.map(item => (
          <div key={`${prefix}-${item.name}`} id={`${prefix}-${item.name}`} className="react-grid-item">
            <h4>{item.name}</h4>
            {item.classes && renderSections(item.classes, `${prefix}-${item.name}-class`)}
            {item.users && renderSections(item.users, `${prefix}-${item.name}-user`)}
            {item.products && (
              <div>
                <h5>Products</h5>
                {item.products.map(p => (
                  <div key={p.name} onClick={() => handleProductClick(p)} style={{ border: '1px solid lightblue', margin: '5px', padding: '5px' }}>
                    {p.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {prefix.includes('class') && (
            <div key={`${prefix}-add-class`} className="react-grid-item add-item" onClick={() => setShowAddClass(true)}>+ Class</div>
        )}
        {prefix.includes('user') && (
            <div key={`${prefix}-add-user`} className="react-grid-item add-item" onClick={() => setShowAddUser(true)}>+ User</div>
        )}
      </GridLayout>
    );
  };

  return (
    <div>
      <h2>Organizations</h2>
      {renderSections(orgs, 'org')}
      <Modal show={showSendStatement} onClose={() => setShowSendStatement(false)}>
        <SendStatementPrompt onSend={handleSendStatement} />
      </Modal>
      <Modal show={showAddClass} onClose={() => setShowAddClass(false)}>
        <AddClassPrompt onCreate={handleAddClass} />
      </Modal>
      <Modal show={showAddUser} onClose={() => setShowAddUser(false)}>
        <AddUserPrompt onCreate={handleAddUser} />
      </Modal>
    </div>
  );
};

export default OrgSection;
