import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainGuard Sentinel header', () => {
  render(<App />);
  const headerElement = screen.getByText(/ChainGuard Sentinel/i);
  expect(headerElement).toBeInTheDocument();
});

test('renders Sign In button', () => {
  render(<App />);
  const signInButton = screen.getByText(/Sign In/i);
  expect(signInButton).toBeInTheDocument();
});

test('renders Sign Up button', () => {
  render(<App />);
  const signUpButton = screen.getByText(/Sign Up/i);
  expect(signUpButton).toBeInTheDocument();
});
