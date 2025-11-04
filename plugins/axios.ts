import axios from 'axios'

export default defineNuxtPlugin(() => {
  const instance = axios.create({
    baseURL: 'https://apiv2.detectivedocs.xyz',
    headers: {
      'Content-Type': 'application/json',
     
    },
  })

  instance.interceptors.request.use((request) => {
    const token = localStorage.getItem('access_token') 
    if (token) {
      request.headers.Authorization = `Bearer ${token}`
    }
    return request
  })

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error('API error:', error.response?.status, error.response?.data)
      return Promise.reject(error)
    }
  )

  return {
    provide: {
      axios: instance,
    },
  }
})
