import React from 'react';
import GridLayout from 'react-grid-layout';

// Import react-grid-layout css
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ProductSection = () => {
  // Mock data for demonstration
  const products = [
    { name: 'Product A' },
    { name: 'Product B' },
    { name: 'Product C' },
  ];

  const layout = products.map((product, index) => ({
    i: product.name,
    x: index % 4,
    y: Math.floor(index / 4),
    w: 1,
    h: 1,
  }));

  return (
    <div>
      <h2>Products</h2>
      <GridLayout className="layout" layout={layout} cols={4} rowHeight={150} width={1200}>
        {products.map(product => (
          <div key={product.name} className="react-grid-item">
            {product.name}
          </div>
        ))}
      </GridLayout>
    </div>
  );
};

export default ProductSection;
