import client from './client';

export const getTripNews = (tripId) => client.get(`/news/${tripId}`);
