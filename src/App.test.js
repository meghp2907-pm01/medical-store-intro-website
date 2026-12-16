import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Shree Sai Enterprise site shell', () => {
  render(<App />);
  expect(screen.getAllByText(/Shree Sai Enterprise/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: /admin login/i })).toBeInTheDocument();
});
