import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/networks";

export const fetchAllNetworks = async () => {
    const response = await axios.get(`${API_BASE_URL}/allNetworks`);
    return response.data;
};

export const getAllNetworks = fetchAllNetworks;

export const addNetwork = async (network) => {
    const response = await axios.post(`${API_BASE_URL}/addNetwork`, network);
    return response.data;
};

export const fetchByType = async (type) => {
    const response = await axios.get(`${API_BASE_URL}/byType?type=${type}`);
    return response.data;
};

export const getNetworksByType = fetchByType;

export const updateNetworkStatus = async (id, status) => {
    const response = await axios.put(`${API_BASE_URL}/${id}/status`, { status });
    return response.data;
};

export const getNetworksSortedBySignal = async () => {
    const response = await axios.get(`${API_BASE_URL}/sortedBySignal`);
    return response.data;
};

export const deleteNetwork = async (id) => {
    await axios.delete(`${API_BASE_URL}/${id}`);
};