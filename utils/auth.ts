import { useCookie } from '#app'

export function getToken() {
  const cookieToken = useCookie('token') 
  return (
    cookieToken.value ||
    localStorage.getItem('access_token') ||
    sessionStorage.getItem('access_token')
  )
}