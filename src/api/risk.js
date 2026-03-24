import client from './client';

export const evaluateRisk = (data) => client.post('/risk/evaluate', data);
