import api from './axios';

export const getMeta = (signal) => api.get('/questions/meta', { signal }).then((res) => res.data);

export const listQuestions = (params, signal) =>
  api.get('/questions', { params, signal }).then((res) => res.data);

export const nextQuestion = (params, signal) =>
  api.get('/questions/next', { params, signal }).then((res) => res.data);

export const toggleBookmark = (id) =>
  api.post(`/questions/${id}/bookmark`).then((res) => res.data.bookmarked);

export const submitAttempt = (payload) => api.post('/attempts', payload).then((res) => res.data);

export const rateAttempt = (id, selfRating) =>
  api.patch(`/attempts/${id}/rating`, { selfRating }).then((res) => res.data);

export const startMock = (payload) => api.post('/mock', payload).then((res) => res.data);

export const getMock = (id, signal) => api.get(`/mock/${id}`, { signal }).then((res) => res.data);

export const saveMockAnswer = (id, payload) =>
  api.post(`/mock/${id}/answer`, payload).then((res) => res.data);

export const finishMock = (id) => api.post(`/mock/${id}/finish`).then((res) => res.data.review);

export const listMocks = (signal) => api.get('/mock', { signal }).then((res) => res.data.data);

export const getStats = (signal) =>
  api
    .get('/stats', { params: { tzOffset: new Date().getTimezoneOffset() }, signal })
    .then((res) => res.data);

export const listCompanies = (params, signal) =>
  api.get('/companies', { params, signal }).then((res) => res.data);

export const getCompany = (slug, signal) =>
  api.get(`/companies/${slug}`, { signal }).then((res) => res.data.company);

export const getProgress = (signal) =>
  api
    .get('/progress', { params: { tzOffset: new Date().getTimezoneOffset() }, signal })
    .then((res) => res.data);
