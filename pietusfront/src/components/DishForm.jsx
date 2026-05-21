import React from "react";

export const DishForm = ({
  formRef,
  form,
  categories,
  editingDishID,
  onChange,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} ref={formRef}>
      <h2>
        {editingDishID
          ? "Atnaujinti patiekalo info"
          : "Sukurti naują patiekalą"}
      </h2>

      <input
        type="text"
        name="dishName"
        value={form.dishName}
        onChange={onChange}
        placeholder="Dish name"
        required
      />

      <input
        type="text"
        name="description"
        value={form.description}
        onChange={onChange}
        placeholder="Description"
        required
      />

      <input
        type="number"
        name="price"
        value={form.price}
        onChange={onChange}
        placeholder="Price"
        required
      />

      <select
        name="category"
        value={form.category}
        onChange={onChange}
        required
      >
        <option value="">Select category</option>
        {Array.isArray(categories) &&
          categories.map((categ) => (
            <option key={categ._id} value={categ._id}>
              {categ.name}
            </option>
          ))}
      </select>

      <input
        type="text"
        name="photo"
        value={form.photo}
        onChange={onChange}
        placeholder="Photo URL"
        required
      />

      <button type="submit">{editingDishID ? "Atnaujinti" : "Sukurti"}</button>
    </form>
  );
};
