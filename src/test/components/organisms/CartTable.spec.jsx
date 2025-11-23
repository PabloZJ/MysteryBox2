import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CartTable from '../../../components/organisms/CartTable';

describe('CartTable Component', () => {
    const mockOnRemove = jasmine.createSpy('onRemove');
    const mockCart = [
        { id: 1, name: 'Producto 1', price: 1000, quantity: 2 },
        { id: 2, name: 'Producto 2', price: 500, quantity: 1 },
    ];

    it('renderiza la tabla y los productos', () => {
        render(<CartTable cart={mockCart} onRemove={mockOnRemove} />);

        expect(screen.getByTestId('cart-table')).toBeTruthy();
        expect(screen.getByText('Producto 1')).toBeTruthy();
        expect(screen.getByText('Producto 2')).toBeTruthy();
    });

    it('muestra precios, cantidades y subtotales correctamente', () => {
        render(<CartTable cart={mockCart} onRemove={mockOnRemove} />);
        expect(screen.getByText('$1000')).toBeTruthy();
        expect(screen.getAllByText('$500').length).toBeGreaterThan(0);
        expect(screen.getAllByText('2').length).toBeGreaterThan(0);
        expect(screen.getAllByText('1').length).toBeGreaterThan(0);
        expect(screen.getByText('$2000')).toBeTruthy();
        expect(screen.getAllByText('$500').length).toBeGreaterThan(0);
    });

    it('llama a onRemove al hacer click en eliminar', () => {
        render(<CartTable cart={mockCart} onRemove={mockOnRemove} />);

        fireEvent.click(screen.getByTestId('cart-remove-1'));
        expect(mockOnRemove).toHaveBeenCalledWith(1);

        fireEvent.click(screen.getByTestId('cart-remove-2'));
        expect(mockOnRemove).toHaveBeenCalledWith(2);
    });

    it('no renderiza nada si cart es null', () => {
        const { container } = render(<CartTable cart={null} onRemove={mockOnRemove} />);
        expect(container.firstChild).toBeNull();
    });
});
