import axios from 'axios'
const BASE = (import.meta.env.VITE_API_URL) || 'http://localhost:7000'

export const api = axios.create({ baseURL: BASE + '/api' })

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})
