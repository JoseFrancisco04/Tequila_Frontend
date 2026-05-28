import api from './api';

export const getProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await api.post('/products', productData);
  return response.data;
};

export const updateProduct = async (codeBar, productData) => {
  const response = await api.put(`/products/${codeBar}`, productData);
  return response.data;
};

export const deleteProduct = async (codeBar) => {
  const response = await api.delete(`/products/${codeBar}`);
  return response.data;
};
