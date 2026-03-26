import axios from "axios";


const API_URL = 'http://localhost:5000/api';


export const fetchAvgCategory = async () => {
  const res = await axios.get(`${API_URL}/product-avg-category`);
  return res.data;
};

export const fetchCountBrand = async () => {
  const res = await axios.get(`${API_URL}/product-count-brand`);
  return res.data;
};