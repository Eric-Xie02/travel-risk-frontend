import client from './client';

export const getUserTrips = () => client.get('/trips/user');
export const getTripById = (id) => client.get(`/trips/${id}`);
export const createTrip = (data) => client.post('/trips', data);
export const createTripFromFlights = (data) => client.post('/trips/flight', data);
export const updateTrip = (id, data) => client.put(`/trips/${id}`, data);
export const deleteTrip = (id) => client.delete(`/trips/${id}`);
