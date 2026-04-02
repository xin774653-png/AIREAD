import axios from 'axios'

// 1. 创建 Axios 实例
export const apiClient = axios.create({
  baseURL: '/api', // 后续可根据环境变量切换
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 2. 请求拦截器：自动携带 Token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 3. 响应拦截器：全局错误处理
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // 统一处理 401 Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_info')
      // 触发页面刷新或跳转登录页（可通过 window.location.href 或 AuthContext 触发）
      window.location.href = '/login?from=' + encodeURIComponent(window.location.pathname)
    }
    return Promise.reject(error)
  }
)
