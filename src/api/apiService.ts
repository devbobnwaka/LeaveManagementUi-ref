import api from "@/lib/axios";

type CrudData = Record<string, any>;

const handleRequest = async (request: Promise<any>) => {
  try {
    const res = await request;
    return res;
  } catch (err: any) {
    throw err;
  }
};

export const apiService = {
  // --- Auth ---
  registerUser: (data: { name: string; email: string; password: string }) =>
    handleRequest(api.post("/auth/register", data)),

  loginUser: (credentials: { email: string; password: string }) =>
    handleRequest(api.post("/token/", credentials)),

  logoutUser: () => handleRequest(api.post("/token/logout/")),

  refreshAccessToken: () => handleRequest(api.post("/token/refresh/")),

  // --- Generic CRUD ---
  create: (endpoint: string, data: CrudData) =>
    handleRequest(api.post(endpoint, data)),

  read: (endpoint: string, params?: Record<string, any>) =>
    handleRequest(api.get(endpoint, { params })),

  update: (endpoint: string, data: CrudData) =>
    handleRequest(api.put(endpoint, data)),

  remove: (endpoint: string) => handleRequest(api.delete(endpoint)),
};
