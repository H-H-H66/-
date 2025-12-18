import axios from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
const httpInstance = axios.create({
  baseURL:"http://pcapi-xiaotuxian-front-devtest.itheima.net",
  timeout:5000
})

//axios请求拦截器
httpInstance.interceptors.request.use(config => {
  // 在发送请求之前做某事
  return config
}, error => {
  // 请求错误时做些事
  return Promise.reject(error)
})

//axios响应拦截器
httpInstance.interceptors.response.use(response => {
  // 对响应数据做点什么
  return response
}, error => {
  // 请求错误时做些事
   ElMessage.error(error.response.data.message)
  return Promise.reject(error)
})

export default httpInstance
