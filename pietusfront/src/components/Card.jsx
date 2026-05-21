import React from "react";

export const Card = ({
  dish,
  user,
  onEdit,
  onDelete,
  onToggle,
  onAddToCart,
}) => {
  return (
    <div>
      {dish.photo && <img src={dish.photo} alt={dish.dishName} width="120px" />}

      <h3>{dish.dishName}</h3>
      <p>{dish.description}</p>

      {dish.category && <p>Category: {dish.category.name}</p>}

      <p>Price: €{dish.price} </p>

      <button onClick={() => onToggle(dish._id)}>
        👍 {dish.ratingCount || 0}
      </button>

      {onAddToCart && (
        <button onClick={() => onAddToCart(dish)}>Add to cart</button>
      )}

      {/* ADMIN'ui skirti mygtukai */}
      {user?.role === "admin" && (
        <>
          {onEdit && <button onClick={() => onEdit(dish)}>EDIT</button>}
          {onDelete && (
            <button onClick={() => onDelete(dish._id)}>DELETE</button>
          )}
        </>
      )}
    </div>
  );
};
