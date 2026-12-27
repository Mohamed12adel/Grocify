import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getAllCategories = async () => {
  try {
    const response = await api.get("/categories");
    console.log(response.data);
    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const getAllProducts = async () => {
  try {
    const response = await api.get("/products");
    console.log(response.data);
    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const getProductsByCategoryId = async (categoryId) => {
  try {
    const response = await api.get(`/products?cat_id=${categoryId}`);
    console.log(response.data);
    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
