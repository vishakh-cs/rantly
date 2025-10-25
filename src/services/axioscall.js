import apiInstance from "./apiInstance";

export const postApi = async (url, data) => {
  const response = await apiInstance.post(url, data);
  return response.data;
};

export const putApi = async (url, data) => {
  const response = await apiInstance.put(url, data);
  return response.data;
};

export const getApi = async (url) => {
  const response = await apiInstance.get(url);
  return response.data;
};


export const getApiBlob = async (url, config = {}) => {
  const response = await apiInstance.get(url, config);
  return response.data;
};

export const deleteApi = async (url) => {
  const response = await apiInstance.delete(url);
  return response.data;
};
export const patchApi = async (url, data) => {
  const response = await apiInstance.patch(url, data);
  return response.data;
};
