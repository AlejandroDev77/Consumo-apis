import axios from 'axios';
import type { NasaImage } from '../types/types';

const API_BASE_URL = 'http://localhost:8080/api/nasa';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ========== NASA APOD ==========

/** Imagen astronómica del día */
export const getImageOfTheDay = async (): Promise<NasaImage> => {
  const response = await apiClient.get<NasaImage>('/apod');
  return response.data;
};

/** Imagen de una fecha específica (YYYY-MM-DD) */
export const getImageByDate = async (date: string): Promise<NasaImage> => {
  const response = await apiClient.get<NasaImage>(`/apod/${date}`);
  return response.data;
};

/** Imágenes aleatorias */
export const getRandomImages = async (count: number = 10): Promise<NasaImage[]> => {
  const response = await apiClient.get<NasaImage[]>('/apod/random', {
    params: { count },
  });
  return response.data;
};

/** Imágenes por rango de fechas */
export const getImagesByDateRange = async (
  startDate: string,
  endDate: string
): Promise<NasaImage[]> => {
  const response = await apiClient.get<NasaImage[]>('/apod/range', {
    params: { startDate, endDate },
  });
  return response.data;
};
