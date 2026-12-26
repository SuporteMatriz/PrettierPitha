// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PrettierPitha title', () => {
    render(<App />);
    const titleElement = screen.getByText(/PrettierPitha/i);
    expect(titleElement).toBeInTheDocument();
});
