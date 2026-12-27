import axios from "axios";

export const getAllCategories = async () => {
  try {
    const response = await axios.get("http://localhost:3000/categories");
    console.log(response.data);
    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const getAllProducts = async () => {
  try {
    const response = await axios.get("http://localhost:3000/products");
    console.log(response.data);
    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const getProductsByCategoryId = async (categoryId) => {
  try {
    const response = await axios.get(
      `http://localhost:3000/products?cat_id=${categoryId}`,
    );
    console.log(response.data);
    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
