import { defineStore } from 'pinia'

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    token: '',
    user: '',
  }),
  actions: {
    // async fetch () {
    //   const infos = await $fetch('https://api.nuxt.com/modules/pinia')
    //   this.token = infos.token
    //   this.user = infos.user
    // },
    // async fetch () {
    //   const infos = await $fetch('https://api.nuxt.com/modules/pinia')
    //   this.token = infos.token
    //   this.user = infos.user
    // },
  },
})
