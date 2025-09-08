import api from "@/lib/axios";

export const fetchStats = async () => {
  const res = await api.get("/stats", { withCredentials: true });
  return res.data;
};
