import { useEffect, useState } from "react";
import {
  getCart,
  updateQuantity,
  clearCart,
  removeFromCart,
} from "../helpers/cartHelpers.js";
import { useNavigate } from "react-router-dom";

export function Cart() {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(getCart());
  }, []);

  const changeQty = (id, amount) => {
    const updated = updateQuantity(id, amount);
    setCart(updated);
  };

  const removeItem = (id) => {
    const updated = removeFromCart(id);
    setCart(updated);
  };

  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleBuy = () => {
    clearCart();
    setCart([]);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate("/alldishes");
  };

  const closeCart = () => {
    navigate("/alldishes");
  };

  return (
    <div>
      <h1>Your Cart</h1>

      <button onClick={closeCart}>← Back to dishes</button>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item) => (
        <div key={item._id}>
          <h3>{item.name}</h3>
          <p>Price: €{item.price}</p>

          <button onClick={() => changeQty(item._id, -1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => changeQty(item._id, 1)}>+</button>

          <button onClick={() => removeItem(item._id)}>Remove</button>

          <p>Total: €{item.price * item.quantity}</p>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h2>Final total: €{getTotal()}</h2>
          <button onClick={handleBuy}>Pirkti</button>
        </>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <button onClick={closeModal}>X</button>
            <h2>Order successful!</h2>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
