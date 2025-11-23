import React from 'react';
import { render, screen } from '@testing-library/react';
import CardBody from '../../../components/molecules/CardBody';

describe('CardBody Component', () => {
    const mockTitle = 'Título de prueba';
    const mockDescription = 'Descripción de prueba';
    const mockPrice = 12345;

    it('renderiza el título correctamente', () => {
        render(
            <CardBody 
                title={mockTitle}
                description={mockDescription}
                price={mockPrice}
            />
        );
        expect(screen.getByText(mockTitle)).toBeTruthy();
    });

    it('renderiza la descripción correctamente', () => {
        render(
            <CardBody 
                title={mockTitle}
                description={mockDescription}
                price={mockPrice}
            />
        );
        expect(screen.getByText(mockDescription)).toBeTruthy();
    });

    it('renderiza el precio formateado correctamente', () => {
        render(
            <CardBody 
                title={mockTitle}
                description={mockDescription}
                price={mockPrice}
            />
        );
        const formattedPrice = `$${mockPrice.toLocaleString()}`;
        expect(screen.getByText(formattedPrice)).toBeTruthy();
    });

    it('aplica las clases CSS correctas', () => {
        render(
            <CardBody 
                title={mockTitle}
                description={mockDescription}
                price={mockPrice}
            />
        );
        const formattedPrice = `$${mockPrice.toLocaleString()}`;

        expect(screen.getByText(mockTitle)).toHaveClass('card-title');
        expect(screen.getByText(mockDescription)).toHaveClass('card-description');
        expect(screen.getByText(formattedPrice)).toHaveClass('card-price', 'text-muted');
    });
});
