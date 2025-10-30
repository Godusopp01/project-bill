import axios from 'axios'

export default defineNuxtPlugin(() => {
  const instance = axios.create({
    baseURL: 'https://apiv2.detectivedocs.xyz',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_SECRET_TOKEN'
    }
  })

  return {
    provide: {
      axios: instance
    }
  }
})
