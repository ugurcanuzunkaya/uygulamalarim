import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('App Component', () => {
    it('renders the header with the title', () => {
        render(<App />);
        expect(screen.getByText(/TextExtractor Pro/i)).toBeInTheDocument();
    });
});
