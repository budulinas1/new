import React, { useEffect, useRef, useState } from "react";
import {
  createDish,
  deleteDish,
  fetchCategories,
  fetchDishes,
  toggleRating,
  updateDish,
} from "../helpers/dishHelpers";
import { DishForm } from "./DishForm";
import { Card } from "./Card";

export const DishPanel = () => {
  const [user, setUser] = useState(null);
  const [dishes, setDishes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingDishID, setEditingDishID] = useState(null);
  const [form, setForm] = useState({
    dishName: "",
    description: "",
    price: "",
    category: "",
    photo: "",
  });

  const formRef = useRef(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser || storedUser.role !== "admin") {
      alert("you don't have permission to get this data");
      return;
    }

    setUser(storedUser);
    loadDishes();
    loadCategories();
  }, []);

  const loadDishes = async () => {
    const data = await fetchDishes();
    const preparedDishes = data.map((el) => ({ ...el, likedByUser: false }));

    setDishes(preparedDishes);
  };

  const loadCategories = async () => {
    const data = await fetchCategories();

    setCategories(data);
  };

  const handleInputChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  //create
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.token) return;

    try {
      if (editingDishID) {
        await updateDish(editingDishID, form, user.token);
        setEditingDishID(null);
      } else {
        await createDish(form, user.token);
      }

      setForm({
        dishName: "",
        description: "",
        price: "",
        category: "",
        photo: "",
      });

      loadDishes();
    } catch (err) {
      console.err(err);
    }
  };

  //update
  const handleEdit = (dish) => {
    setForm({
      dishName: dish.dishName || "",
      description: dish.description || "",
      price: dish.price || "",
      category: dish.category?._id || "",
      photo: dish.photo || "",
    });

    setEditingDishID(dish._id);
    formRef.current.scrollIntoView({ behaviour: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!user?.token) {
      return;
    }

    try {
      await deleteDish(id, user.token);
      setDishes((prev) => prev.filter((el) => el._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // RATING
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

  if (!user) return null;

  return (
    <div>
      {/* FORM */}
      <DishForm
        formRef={formRef}
        form={form}
        categories={categories}
        editingDishID={editingDishID}
        onChange={handleInputChange}
        onSubmit={handleSubmit}
      />

      {/* dishCards */}
      <div>
        {Array.isArray(dishes) &&
          dishes.map((el) => (
            <Card
              key={el._id}
              dish={el}
              user={user}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggle={handleToggleLike}
            />
          ))}
      </div>
    </div>
  );
};
