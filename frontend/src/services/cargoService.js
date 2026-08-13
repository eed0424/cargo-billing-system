import api from './api';

const cargoService = {
  // Get all cargo
  getAllCargo: async (params = {}) => {
    const response = await api.get('/cargo', { params });
    return response.data;
  },
  
  // Get single cargo
  getCargo: async (id) => {
    const response = await api.get(`/cargo/${id}`);
    return response.data;
  },
  
  // Create cargo
  createCargo: async (cargoData) => {
    const response = await api.post('/cargo', cargoData);
    return response.data;
  },
  
  // Update cargo
  updateCargo: async (id, cargoData) => {
    const response = await api.put(`/cargo/${id}`, cargoData);
    return response.data;
  },
  
  // Delete cargo
  deleteCargo: async (id) => {
    const response = await api.delete(`/cargo/${id}`);
    return response.data;
  }
};

export default cargoService;