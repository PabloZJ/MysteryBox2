import React from 'react';
import { render, screen } from '@testing-library/react';
import FeatureCard from '../../../components/molecules/FeatureCard';

describe('FeatureCard Component', () => {
    const mockProps = {
        title: 'Título de prueba',
        description: 'Descripción de prueba',
        img: 'test-image.jpg'
    };

    it('renderiza el título correctamente', () => {
        render(<FeatureCard {...mockProps} />);
        expect(screen.getByText(mockProps.title)).toBeTruthy();
    });

    it('renderiza la descripción correctamente', () => {
        render(<FeatureCard {...mockProps} />);
        expect(screen.getByText(mockProps.description)).toBeTruthy();
    });

    it('renderiza la imagen si se proporciona', () => {
        render(<FeatureCard {...mockProps} />);
        const image = screen.getByRole('img', { name: mockProps.title });
        expect(image).toBeTruthy();
        expect(image.getAttribute('src')).toBe(mockProps.img);
    });

    it('no renderiza imagen si no se proporciona', () => {
        render(<FeatureCard title="Solo título" description="Solo descripción" />);
        const images = screen.queryAllByRole('img');
        expect(images.length).toBe(0);
    });

    it('aplica las clases CSS correctas', () => {
        render(<FeatureCard {...mockProps} />);
        const card = screen.getByText(mockProps.title).closest('div');
        expect(card).toHaveClass('custom-feature-card');
    });
});
