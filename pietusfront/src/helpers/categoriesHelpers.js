const API_URL = "http://localhost:8000/categories";

const getToken = () => JSON.parse(localStorage.getItem("user"))?.token;

// get all categories (categories list)
export const getAllCategories = async () => {
  const response = await fetch(`${API_URL}/all`);
  if (!response) throw new Error("Failed to fetch categories");

  const data = await response.json();
  console.log(data);
  return data;
};

// create gategory categoryName-->name
export const createCategory = async (name) => {
  const token = getToken();

  const response = await fetch(`${API_URL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name }),
  });

  if (!response) throw new Error("Failed to create category");
  return response.json();
};

// update category categoryName-->name
export const updateCategory = async (id, name) => {
  const token = getToken();

  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name }),
  });

  if (!response) throw new Error("Failed to update category");
  return response.json();
};

// delete category
export const deleteCategory = async (id) => {
  const token = getToken();

  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response) throw new Error("Failed to delete category");
  return response.json();
};
