import { defineStore } from "pinia"
import { ref } from "vue"

export const useAuthStore = defineStore("auth", () => {
  const isAuthenticated = ref(false)
  const user = ref(null)

  function login(username, password) {
    // 模拟登录验证
    if (username === "admin" && password === "admin123") {
      isAuthenticated.value = true
      user.value = {
        username: "admin",
        name: "管理员",
        role: "admin",
      }
      localStorage.setItem("auth_token", "mock_token_12345")
      return true
    }
    return false
  }

  function logout() {
    isAuthenticated.value = false
    user.value = null
    localStorage.removeItem("auth_token")
  }

  function checkAuth() {
    const token = localStorage.getItem("auth_token")
    if (token) {
      isAuthenticated.value = true
      user.value = {
        username: "admin",
        name: "管理员",
        role: "admin",
      }
    }
  }

  return {
    isAuthenticated,
    user,
    login,
    logout,
    checkAuth,
  }
})
