import { api } from "./api";

interface UploadTicket {
  uploadUrl: string;
  fields: Record<string, string>;
}

// The file goes straight to Cloudinary; our server only signs the request.
export async function uploadImage(signaturePath: string, image: Blob) {
  const { uploadUrl, fields } = await api<UploadTicket>(signaturePath, { method: "POST" });
  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => form.append(key, value));
  form.append("file", image);
  const response = await fetch(uploadUrl, { method: "POST", body: form }).catch(() => null);
  const data = (await response?.json().catch(() => null)) as { secure_url?: string } | null;
  if (!response?.ok || !data?.secure_url) throw new Error("The photo could not be uploaded");
  return data.secure_url;
}
