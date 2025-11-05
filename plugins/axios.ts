import axios, { type InternalAxiosRequestConfig } from 'axios'

export default defineNuxtPlugin(() => {
  const instance = axios.create({
    baseURL: 'https://apiv2.detectivedocs.xyz',
    headers: {
      'Content-Type': 'application/json',
     
    },
  })

  instance.interceptors.request.use((request: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token') 
    if (token && request.headers) {
      request.headers.Authorization = `Bearer ${token}`
    }
    return request
  })

  interface ApiResponse<T = any> {
    data: T
    status: number
    statusText: string
    headers: any
    config: any
    request?: any
  }

  interface ApiError {
    response?: {
      status: number
      data: any
    }
  }

  instance.interceptors.response.use(
    (response: ApiResponse) => response,
    (error: ApiError) => {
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
