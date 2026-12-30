
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateQuantity, removeItem } from "./CartSlice";

function CartItem({ onContinueShopping }) {
    const dispatch = useDispatch();

    const cartItems = useSelector(
        (state) => state.cart?.cartItems || []
    );

    // Calculate the total cost of one item
    const calculateTotalCost = (item) => {
        return item.quantity * Number(item.cost);
    };

    // Calculate the total amount of the cart
    const calculateTotalAmount = () => {
        return cartItems.reduce(
            (total, item) =>
                total + item.quantity * Number(item.cost),
            0
        );
    };

    // Increase item quantity
    const handleIncrement = (item) => {
        dispatch(
            updateQuantity({
                id: item.id,
                quantity: item.quantity + 1
            })
        );
    };

    // Decrease item quantity or remove it
    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(
                updateQuantity({
                    id: item.id,
                    quantity: item.quantity - 1
                })
            );
        } else {
            dispatch(removeItem(item.id));
        }
    };

    // Delete an item from the cart
    const handleRemove = (item) => {
        dispatch(removeItem(item.id));
    };

    // Checkout message
    const handleCheckoutShopping = () => {
        alert("Thank you for shopping with Paradise Nursery! Checkout functionality is coming soon.");
    };

    // Continue shopping
    const handleContinueShopping = () => {
        if (onContinueShopping) {
            onContinueShopping();
        }
    };

    return (
        <div className="cart-container">
            <h1>Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <h2>Your cart is empty!</h2>
                    <p>Explore our beautiful plants and add your favourites.</p>

                    <button
                        className="get-started-button"
                        onClick={handleContinueShopping}
                    >
                        Continue Shopping
                    </button>
                </div>
            ) : (
                <>
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div
                                className="cart-item"
                                key={item.id}
                            >
                                <img
                                    className="cart-item-image"
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="cart-item-details">
                                    <h3 className="cart-item-name">
                                        {item.name}
                                    </h3>

                                    <p className="cart-item-cost">
                                        Unit Price: ₹{item.cost}
                                    </p>

                                    <p>
                                        Quantity: {item.quantity}
                                    </p>

                                    <p>
                                        Total: ₹
                                        {calculateTotalCost(item).toFixed(2)}
                                    </p>

                                    <div className="quantity-controls">
                                        <button
                                            onClick={() =>
                                                handleDecrement(item)
                                            }
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                handleIncrement(item)
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        className="cart-item-delete"
                                        onClick={() =>
                                            handleRemove(item)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>
                            Total Cart Amount: ₹
                            {calculateTotalAmount().toFixed(2)}
                        </h2>

                        <button
                            className="get-started-button1"
                            onClick={handleCheckoutShopping}
                        >
                            Checkout
                        </button>

                        <button
                            className="get-started-button"
                            onClick={handleContinueShopping}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default CartItem;
