import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export const getStudent = () => axios.get(`${BASE}/student`)
export const updateStudent = (data) => axios.put(`${BASE}/student`, data)
