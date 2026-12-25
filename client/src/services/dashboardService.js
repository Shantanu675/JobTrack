
import api from "./api";

export const getDashboardStats = async () => {
  const response = await api.get("/dashboard/stats");
  return response.data;
};

export const getRecentActivities = async () => {
  const response = await api.get("/activities");
  return response.data;
};

export const getReminders = async () => {
  const response = await api.get("/reminders");
  return response.data;
};
