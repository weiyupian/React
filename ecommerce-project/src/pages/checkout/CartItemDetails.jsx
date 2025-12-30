import axios from "axios";
import { formatMoney } from "../../utils/money";
import { useState } from "react";

export function CartItemDetails({ cartItem, loadCart }) {
  const [updateState, setUpdateState] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  const updateQuantity = async () => {
    if (updateState) {
      setUpdateState(false);

      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: Number(quantity),
      });

      await loadCart();
    } else {
      setUpdateState(true);
    }
  };

  const inputQuantity = (event) => {
    setQuantity(event.target.value);
  };

  const onKeyDownInputQuantity = (event) => {
    if (event.key === 'Enter') {
      updateQuantity();
    } else if (event.key === 'Escape') {
      setQuantity(cartItem.quantity);
      setUpdateState(false);
    }
  };

  return (
    <>
      <img className="product-image"
        src={cartItem.product.image} 
        data-testid="cart-item-image" />

      <div className="cart-item-details">
        <div className="product-name"
          data-testid="cart-item-name" >
          {cartItem.product.name}
        </div>
        <div className="product-price"
          data-testid="cart-item-price" >
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span data-testid="cart-item-quantity">
            Quantity:
            <input
              value={quantity}
              onChange={inputQuantity}
              onKeyDown={onKeyDownInputQuantity}
              className="quantity-textbox"
              type="text"
              style={{ opacity: updateState ? 1 : 0 }}
            />
            <span className="quantity-label">{cartItem.quantity}</span>
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={updateQuantity}
          >
            Update
          </span>
          <span className="delete-quantity-link link-primary"
            data-testid="cart-item-delete-quantity-link"
            onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
    </>
  );
}