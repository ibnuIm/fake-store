import { apiClient } from "../../utils/axios";
import { API_ENDPOINTS } from "../../constants/apiEndpoints";

export const fetchDataProducts = async () => {
  const { data } = await apiClient.get(API_ENDPOINTS.PRODUCTS);
  return data;
};
