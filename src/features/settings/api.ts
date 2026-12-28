import { api } from "@/lib/api";

// Removes everything the server holds about the signed-in person. The login itself stays.
export const deleteMe = () => api<void>("/me", { method: "DELETE" });
