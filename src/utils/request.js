import axios from 'axios'

// 创建axios实例
const service = axios.create({
  // 基础URL设置为指定的IP地址
  baseURL: 'http://185.227.152.81:8081/',
  // 请求超时时间
  timeout: 10000,
  // 设置请求头
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 可以在这里添加token等认证信息
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    // 请求错误处理
    console.error('request error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    // 只返回响应数据
    return response.data
  },
  error => {
    // 响应错误处理
    console.error('response error:', error)
    
    // 处理不同的错误状态码
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // 未授权，可以在这里跳转到登录页
          console.error('未授权，请重新登录')
          break
        case 404:
          console.error('请求的资源不存在')
          break
        case 500:
          console.error('服务器错误')
          break
        default:
          console.error('请求失败')
      }
    }
    
    return Promise.reject(error)
  }
)

export default service