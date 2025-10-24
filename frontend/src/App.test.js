import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header and button', () => {
  render(<App />);
  const headerElement = screen.getByText(/React Frontend/i);
  expect(headerElement).toBeInTheDocument();
  const buttonElement = screen.getByText(/Click me/i);
  expect(buttonElement).toBeInTheDocument();
});
