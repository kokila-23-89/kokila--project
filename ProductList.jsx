
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import CartItem from "./CartItem";

const plantsArray = [
    {
        category: "Indoor Plants",
        plants: [
            { id: 1, name: "Snake Plant", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500", cost: 299 },
            { id: 2, name: "Peace Lily", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500", cost: 349 },
            { id: 3, name: "Areca Palm", image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=500", cost: 499 },
            { id: 4, name: "Spider Plant", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500", cost: 199 },
            { id: 5, name: "Money Plant", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500", cost: 249 },
            { id: 6, name: "ZZ Plant", image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b5b?w=500", cost: 399 }
        ]
    },
    {
        category: "Outdoor Plants",
        plants: [
            { id: 7, name: "Hibiscus", image: "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?w=500", cost: 199 },
            { id: 8, name: "Rose Plant", image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=500", cost: 249 },
            { id: 9, name: "Jasmine", image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500", cost: 179 },
            { id: 10, name: "Bougainvillea", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500", cost: 299 },
            { id: 11, name: "Marigold", image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=500", cost: 149 },
            { id: 12, name: "Ixora", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500", cost: 199 }
        ]
    },
    {
        category: "Succulent Plants",
        plants: [
            { id: 13, name: "Aloe Vera", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500", cost: 149 },
            { id: 14, name: "Echeveria", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500", cost: 199 },
            { id: 15, name: "Jade Plant", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500", cost: 249 },
            { id: 16, name: "Haworthia", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500", cost: 179 },
            { id: 17, name: "String of Pearls", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500", cost: 299 },
            { id: 18, name: "Cactus", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500", cost: 129 }
        ]
    }
];

function ProductList({ onHomeClick }) {
    const dispatch = useDispatch();
    const cartItems = useSelector(
        (state) => state.cart?.cartItems || []
    );

    const [showCart, setShowCart] = useState(false);
    const [addedToCart, setAddedToCart] = useState({});

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));

        setAddedToCart((prev) => ({
            ...prev,
            [plant.name]: true
        }));
    };

    const calculateTotalQuantity = () => {
        return cartItems.reduce(
            (total, item) => total + item.quantity,
            0
        );
    };

    const handleHomeClick = () => {
        setShowCart(false);
        if (onHomeClick) {
            onHomeClick();
        }
    };

    const handlePlantsClick = () => {
        setShowCart(false);
    };

    const handleCartClick = () => {
        setShowCart(true);
    };

    const handleContinueShopping = () => {
        setShowCart(false);
    };

    return (
        <div className="product-page">

            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="navbar-brand">
                    <button onClick={handleHomeClick}>
                        Paradise Nursery
                    </button>
                </div>

                <div className="navbar-links">
                    <button onClick={handleHomeClick}>
                        Home
                    </button>

                    <button onClick={handlePlantsClick}>
                        Plants
                    </button>

                    <button onClick={handleCartClick}>
                        🛒 Cart
                        <span
                            className="cart_quantity_count"
                            id="cart_quantity_count"
                        >
                            {calculateTotalQuantity()}
                        </span>
                    </button>
                </div>
            </nav>

            {/* Product Listing and Cart */}
            {!showCart ? (
                <main className="plant-section">
                    <h1>Our Beautiful Plants</h1>
                    <p>Discover plants to make your space greener.</p>

                    {plantsArray.map((category) => (
                        <section
                            className="plant-category"
                            key={category.category}
                        >
                            <h2>{category.category}</h2>

                            <div className="product-list">
                                {category.plants.map((plant) => (
                                    <div
                                        className="plant-card"
                                        key={plant.id}
                                    >
                                        <img
                                            src={plant.image}
                                            alt={plant.name}
                                        />

                                        <h3>{plant.name}</h3>

                                        <p>
                                            Price: ₹{plant.cost}
                                        </p>

                                        <button
                                            onClick={() =>
                                                handleAddToCart(plant)
                                            }
                                            disabled={
                                                addedToCart[plant.name]
                                            }
                                        >
                                            {addedToCart[plant.name]
                                                ? "Added to Cart"
                                                : "Add to Cart"}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </main>
            ) : (
                <CartItem
                    onContinueShopping={handleContinueShopping}
                />
            )}
        </div>
    );
}

export default ProductList;
