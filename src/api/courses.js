import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export const getCourses = () => axios.get(`${BASE}/courses`)
export const addCourse = (data) => axios.post(`${BASE}/courses`, data)
export const updateCourse = (id, data) => axios.put(`${BASE}/courses/${id}`, data)
export const deleteCourse = (id) => axios.delete(`${BASE}/courses/${id}`)
