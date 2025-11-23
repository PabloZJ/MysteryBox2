import React from 'react';
import Button from '../atoms/Button';
import Text from '../atoms/Text';

function CartItemRow({ item, onRemove, dataTestId }) {
  return (
    <tr data-testid={dataTestId}>
      <td data-testid={`cart-name-${item.id}`} className="cart-item-name">
        <Text>{item.name}</Text>
      </td>
      <td data-testid={`cart-price-${item.id}`} className="cart-item-price">
        <Text>${item.price}</Text>
      </td>
      <td data-testid={`cart-quantity-${item.id}`} className="cart-item-quantity">
        <Text>{item.quantity}</Text>
      </td>
      <td data-testid={`cart-subtotal-${item.id}`} className="cart-item-subtotal">
        <Text>${item.price * item.quantity}</Text>
      </td>
      <td className="cart-item-actions">
        <Button variant="danger" size="sm" onClick={() => onRemove(item.id)} data-testid={`cart-remove-${item.id}`}>
          Eliminar
        </Button>
      </td>
    </tr>
  );
}

export default CartItemRow;
