import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
    it('renders correctly', () => {
        const { getByText } = render(<Button>Click me</Button>);
        expect(getByText('Click me')).toBeInTheDocument();
    });

    it('applies variant classes', () => {
        const { container } = render(<Button variant="primary">Button</Button>);
        const button = container.querySelector('button');
        expect(button?.className).toContain('btn-primary');
    });

    it('applies size classes', () => {
        const { container } = render(<Button size="large">Button</Button>);
        const button = container.querySelector('button');
        expect(button?.className).toContain('btn-large');
    });
});
