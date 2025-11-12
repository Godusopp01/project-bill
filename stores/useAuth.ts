import { ref } from 'vue'
import { useRouter } from 'vue-router'

export function useAuth() {
  const user = ref<any>(null)
  const isLoading = ref(false)
  const errors = ref({
    username: '',
    email: '',
    password: '',
    confirmpassword: '',
    acceptRules: ''
  })

  let iziToast: any = null

  const initToast = async () => {
    if (!iziToast) {
      const module = await import('izitoast')
      iziToast = module.default || module
      await import('izitoast/dist/css/iziToast.min.css')
    }
  }

  const validateRegister = (form: {
    username: string
    email: string
    password: string
    confirmpassword: string
    acceptRules: boolean
  }) => {
    errors.value = { username: '', email: '', password: '', confirmpassword: '', acceptRules: '' }
    let valid = true

    if (!form.username) {
      errors.value.username = 'Please enter your username.'
      valid = false
    } else {
      form.username = form.username.trim()

      if (/\s/.test(form.username)) {
        errors.value.username = 'Username cannot contain spaces.'
        valid = false
      }
      else if (!/^(?=.*[A-Za-z])[A-Za-z0-9]+$/.test(form.username)) {
        errors.value.username = 'Username must be in English letters and cannot be numbers only.'
        valid = false
      }
    }
    
    if (!form.email) { errors.value.email = 'Please enter your email.'; valid = false }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.value.email = 'Invalid email format.'; valid = false }

    if (!form.password) { errors.value.password = 'Please enter your password.'; valid = false }
    else {
      const pwPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};:'",.<>/?\\|`~]).{8,}$/
      if (!pwPattern.test(form.password)) {
        errors.value.password = 'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
        valid = false
      }
    }

    if (!form.confirmpassword) { errors.value.confirmpassword = 'Please confirm your password.'; valid = false }
    else if (form.password !== form.confirmpassword) { errors.value.confirmpassword = 'Passwords do not match.'; valid = false }

    if (!form.acceptRules) { errors.value.acceptRules = 'You must accept the rules.'; valid = false }

    if (!valid && iziToast) {
      iziToast.warning({ title: 'Form Incomplete', message: 'Please fill all required fields', position: 'topRight' })
    }

    return valid
  }

  const register = async (form: {
    username: string
    email: string
    password: string
    confirmpassword: string
    acceptRules: boolean
  }) => {
    await initToast()
    if (!validateRegister(form)) return false

    isLoading.value = true
    try {
      const { $axios } = useNuxtApp()
      const res = await $axios.post('/auth/register', {
        username: form.username,
        email: form.email,
        password: form.password
      })

      user.value = res.data.user || null
      iziToast.success({ title: 'Success', message: 'Account created successfully! You can log in now.', position: 'topRight' })
      return true
    } catch (err: any) {
      iziToast.error({ title: 'Register Failed', message: err.response?.data?.message || err.message || 'Server error', position: 'topRight' })
      return false
    } finally {
      isLoading.value = false
    }
  }

  const validateLogin = (form: { email: string; password: string }) => {
    errors.value.email = ''
    errors.value.password = ''
    let valid = true

    if (!form.email) { errors.value.email = 'Please enter your email.'; valid = false }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.value.email = 'Invalid email format.'; valid = false }

    if (!form.password) { errors.value.password = 'Please enter your password.'; valid = false }
    else {
      const pwPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};:'",.<>/?\\|`~]).{8,}$/
      if (!pwPattern.test(form.password)) {
        errors.value.password = 'Password must be at least 8 characters and include uppercase, lowercase, number, and special character'
        valid = false
      }
    }

    if (!valid && iziToast) {
      iziToast.warning({ title: 'Form Incomplete', message: 'Please fill all required fields correctly', position: 'topRight' })
    }

    return valid
  }

  const login = async (form: { email: string; password: string; stayLogin?:boolean}) => {
    await initToast()
    if (!validateLogin(form)) return false

    console.log('Login attempt:', { email: form.email, stayLogin: form.stayLogin })

    isLoading.value = true
    try {
      const { $axios } = useNuxtApp()
      const res = await $axios.post('/auth/login', {
        email: form.email,
        password: form.password,
        stayLogin: form.stayLogin
      })

      if (res.data?.access_token) {
        const token = res.data.access_token
        const userData =res.data.user
        const userId = userData?.id || userData?._id || userData?.userId

        user.value = userData

        if (form.stayLogin) {
          localStorage.setItem('access_token', token)
          localStorage.setItem('user', JSON.stringify(userData))
          localStorage.setItem('userId', userId)

          const tokenCookie = useCookie('token', {
          maxAge: 60 * 60 * 24 * 7, // 7 days
          httpOnly: false,
          secure: true,
          sameSite: 'strict'
        })
        tokenCookie.value = token
        } else {
          sessionStorage.setItem('access_token', token)
          sessionStorage.setItem('user', JSON.stringify(userData))
          sessionStorage.setItem('userId', userId)
        
          const tokenCookie = useCookie('token',{
            maxAge: undefined,
            httpOnly: false,
            secure: true,
            sameSite: 'strict'
          })
          tokenCookie.value = token
        }
        user.value = userData
        iziToast.success({ title: 'Login Successful', message: 'Welcome back!', position: 'topRight' })
        
        //user.value = res.data.user || null
        //localStorage.setItem('user', JSON.stringify(userData))

        return true
      } else {
        iziToast.error({ title: 'Login Failed', message: res.data.message || 'Invalid username or password', position: 'topRight' })
        return false
      }
    } catch (err: any) {
      iziToast.error({ title: 'Server Error', message: err.response?.data?.message || err.message || 'Cannot connect to server', position: 'topRight' })
      return false
    } finally {
      isLoading.value = false
    }
  }

  if (process.client) {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      user.value = JSON.parse(storedUser)
    } else {
      const sessionUser = sessionStorage.getItem('user')
      if (sessionUser) {
        user.value = JSON.parse(sessionUser)
      } 
    }
  }

  const logout = async () => {
    user.value = null
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')
    localStorage.removeItem('userId')

    sessionStorage.removeItem('access_token')
    sessionStorage.removeItem('user')
    sessionStorage.removeItem('userId')

    const tokenCookie = useCookie('token')
    tokenCookie.value = null
    
    await initToast()
    iziToast.success({
      title: 'Logged out',
      message: 'You have been logged out successfully.',
      position: 'topRight'
    })
  }

  return { user, isLoading, errors, register, login,logout }
}
