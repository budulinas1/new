import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { fetchDishes, toggleRating } from "../helpers/dishHelpers";
import { handleSignOut } from "../helpers/userHelpers";
import { addToCart, getCart } from "../helpers/cartHelpers";

import { Card } from "./Card";

export const AllDishes = () => {
  const [user, setUser] = useState(null);
  const [dishes, setDishes] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  // gauti user token iš LS
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  // gauti patiekalus iš DB
  useEffect(() => {
    loadDishes();
  }, []);

  const loadDishes = async () => {
    const data = await fetchDishes();
    const preparedDishes = data.map((el) => ({ ...el, likedByUser: false }));

    setDishes(preparedDishes);
    updateCartCount();
  };

  const updateCartCount = () => {
    const cart = getCart();

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(totalItems);
  };

  // add dish to cart
  const handleAddToCart = (dish) => {
    addToCart(dish);
    updateCartCount();
    alert("Dish added to cart");
  };

  // rate/unrate a dish
  const handleToggleLike = async (id) => {
    try {
      const result = await toggleRating(id, user.token);

      setDishes((prev) =>
        prev.map((dish) =>
          dish._id === id
            ? {
                ...dish,
                ratingCount: result.ratingCount,
                likedByUser: result.liked,
              }
            : dish
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1>Welcome, {user.userName}</h1>

      <Link to="/cart">🛒{cartCount && <span>{cartCount}</span>}</Link>
      <button onClick={() => handleSignOut(navigate("/"))}>Sign out</button>

      <div>
        {dishes.map((dish) => (
          <Card
            key={dish._id}
            dish={dish}
            user={user}
            onToggle={handleToggleLike}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
};
