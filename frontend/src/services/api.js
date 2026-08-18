import axios from "axios";

// ======================================
// AXIOS BASE
// ======================================

const api = axios.create({
    baseURL: "http://localhost:8080/api"
});

// ======================================
// SENSOR APIs
// ======================================

export const getSensorData = async () => {
    const response = await api.get("/sensor");
    return response.data;
};

export const updateSensorData = async (sensor) => {
    const response = await api.post("/sensor/update", sensor);
    return response.data;
};

// ======================================
// INVENTORY APIs
// ======================================

export const getAllProducts = async () => {
    const response = await api.get("/inventory/all");
    return response.data;
};

export const getStoredProducts = async () => {
    const response = await api.get("/inventory/stored");
    return response.data;
};

export const addProduct = async (product) => {
    const response = await api.post("/inventory/add", product);
    return response.data;
};

export const dispatchProduct = async (id) => {
    const response = await api.put(`/inventory/dispatch/${id}`);
    return response.data;
};

// ======================================
// AI APIs
// ======================================

export const predictSpoilage = async (prediction) => {
    const response = await api.post("/prediction", prediction);
    return response.data;
};

export default api;