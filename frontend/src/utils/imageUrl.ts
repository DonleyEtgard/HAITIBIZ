import type React from "react";

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%23111827'/%3E%3Cpath d='M180 260l70-80 55 60 45-50 70 70H180z' fill='%23334155'/%3E%3Ccircle cx='380' cy='135' r='28' fill='%23334155'/%3E%3C/svg%3E";

const getBackendBaseUrl = () => {
  const configuredUrl = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL;
  const baseUrl = configuredUrl || (import.meta.env.DEV ? "http://localhost:3000" : "");
  return baseUrl.replace(/\/api\/?$/, "").replace(/\/+$/, "");
};

export const getImageUrl = (imagePath?: string | null): string => {
  const image = imagePath?.trim();
  if (!image) return PLACEHOLDER_IMAGE;

  if (/^https?:\/\//i.test(image) && !/localhost(?::\d+)?(?:\/|$)/i.test(image)) {
    return image;
  }

  const path = image.replace(/^https?:\/\/localhost(?::\d+)?/i, "");
  if (/^data:|^blob:/i.test(path)) return path;

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getBackendBaseUrl()}${normalizedPath}`;
};

export const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = PLACEHOLDER_IMAGE;
};
