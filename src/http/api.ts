import { api } from "./client";

// auth service
export const register =(token: string) => api.post("/auth/register", { token });

export const login = (token: string) => api.post("/auth/login", { token });



export const self = () => api.get("/auth/self");

export const logout = () => api.post("/auth/logout");

export const createApiKey = (name: string) => api.post("/api/",{name})

export const deleteApiKey = (key: string) =>
    api.delete("/api/delete", { data: { key } });


export const listApiKey = () => api.get("/api/")