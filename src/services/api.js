import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://africa-backend.onrender.com/",   // Important
  headers: {
    "Content-Type": "application/json",
  },
});

export const leadsAPI = {
  async init(payload) {
    const { data } = await apiClient.post("api/leads/init", payload);
    return data;
  },

  async update(leadId, payload) {
    const { data } = await apiClient.patch(`api/leads/${leadId}`, payload);
    return data;
  },

  async submit(leadId, payload) {
    const { data } = await apiClient.post(`api/leads/${leadId}/submit`, payload);
    return data;
  },
};