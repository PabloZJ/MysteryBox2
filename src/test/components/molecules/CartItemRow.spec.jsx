import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CartItemRow from '../../../components/molecules/CartItemRow';

describe('CartItemRow Component', () => {
  const item = { id: 1, name: 'Producto Test', price: 1000, quantity: 3 };
  const onRemove = jasmine.createSpy('onRemove');

  it('renderiza el nombre del producto', () => {
    render(<table><tbody><CartItemRow item={item} onRemove={onRemove} /></tbody></table>);
    expect(screen.getByTestId(`cart-name-${item.id}`).textContent).toBe(item.name);
  });

  it('renderiza el precio', () => {
    render(<table><tbody><CartItemRow item={item} onRemove={onRemove} /></tbody></table>);
    expect(screen.getByTestId(`cart-price-${item.id}`).textContent).toBe(`$${item.price}`);
  });

  it('renderiza la cantidad', () => {
    render(<table><tbody><CartItemRow item={item} onRemove={onRemove} /></tbody></table>);
    expect(screen.getByTestId(`cart-quantity-${item.id}`).textContent).toBe(`${item.quantity}`);
  });

  it('renderiza el subtotal', () => {
    render(<table><tbody><CartItemRow item={item} onRemove={onRemove} /></tbody></table>);
    expect(screen.getByTestId(`cart-subtotal-${item.id}`).textContent).toBe(`$${item.price * item.quantity}`);
  });

  it('llama a onRemove al hacer click', () => {
    render(<table><tbody><CartItemRow item={item} onRemove={onRemove} /></tbody></table>);
    fireEvent.click(screen.getByTestId(`cart-remove-${item.id}`));
    expect(onRemove).toHaveBeenCalledWith(item.id);
  });
});
