import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
    const navigate = useNavigate();

    const [cart, setCart] = useState([
        {
            name: "Harry Potter and the Philosopher’s Stone",
            price: 22.99,
            quantity: 1,
            img: "https://via.placeholder.com/120x180?text=Harry+Potter",
        },
        {
            name: "Life of Pi",
            price: 19.99,
            quantity: 2,
            img: "https://via.placeholder.com/120x180?text=Life+of+Pi",
        },
    ]);

    const removeFromCart = (index: number) => {
        setCart(cart.filter((_, i) => i !== index));
    };

    const updateQuantity = (index: number, change: number) => {
        setCart((prev) =>
            prev.map((item, i) =>
                i === index
                    ? { ...item, quantity: Math.max(1, item.quantity + change) }
                    : item
            )
        );
    };

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <section className="cart-page">
            <h2 className="section-title">Your Cart</h2>

            {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
            ) : (
                <div className="cart-table">
                    {cart.map((item, index) => (
                        <div className="cart-item" key={index}>
                            <img src={item.img} alt={item.name} />
                            <div className="cart-info">
                                <h3>{item.name}</h3>
                                <p>${item.price.toFixed(2)}</p>
                                <div className="quantity-control">
                                    <button onClick={() => updateQuantity(index, -1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(index, 1)}>+</button>
                                </div>
                            </div>
                            <div className="cart-actions">
                                <p className="subtotal">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(index)}
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="cart-total">
                        <p>Total:</p>
                        <h3>${total.toFixed(2)}</h3>
                        <button
                            className="btn-checkout"
                            onClick={() => navigate("/checkout")}
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default CartPage;
