import axios from "axios";
import { useState } from 'react';
import { formatMoney } from "../../utils/money";

export function CartItemDetails({ cartItem, loadCart }) {
  const [show, setShow] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  }

  const change = () => {
    if (show) {
      const update = async () => {
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
          quantity: Number(quantity)
        });
        setShow(false);
        await loadCart();
      };
      update();
    } else {
      setShow(true);
    }
  }

  const saveQuantity = (event) => {
    setQuantity(event.target.value)
  }

  const submit = (event) => {
    if (event.key === 'Enter') {
      change()
    } else if (event.key === 'Escape') {
      setQuantity(cartItem.quantity);
      setShow(false);
    }
  };

  return (
    <>
      <img className="product-image"
        src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">
          {cartItem.product.name}
        </div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            <input
              style={{ display: show ? 'initial' : 'none' }}
              className="update-quantity-input"
              type="text" value={quantity}
              onChange={saveQuantity}
              onKeyDown={submit}
            />
            <span className="quantity-label">{cartItem.quantity}</span>
          </span>
          <span className="update-quantity-link link-primary" onClick={change} >
            Update
          </span>
          <span className="delete-quantity-link link-primary"
            onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
    </>
  );
}