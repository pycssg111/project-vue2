import Axios from 'axios';
import store from '../store';
import { Loading } from 'element-ui';
import { Message } from 'element-ui';
export const baseURL = 'http://localhost:3000'
let loadInstance = null;
const request = Axios.create({
  baseURL: baseURL,
  timeout: 120000
})
// 全局请求拦截器
request.interceptors.request.use(
  config => {
    loadInstance = Loading.service(true);
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);
// 全局响应拦截器
request.interceptors.response.use(
  res => {
    loadInstance.close()
    console.log(res)
    if (res.data.code === "401") {
      // 401表示没有登录
      // 提示没有登录
      Message.error("请先登录")
      // 修改vuex的showLogin状态,显示登录组件
      store.dispatch("setShowLogin", true);
    }
    if (res.data.code === "500") {
      // 500表示服务器异常
      // 跳转error页面
      Message.error('后端服务器异常，请检查')
    }
    return res;
  },
  error => {
    loadInstance.close()
    Message.error('未知错误，请检查')
    // 跳转error页面
    return Promise.reject(error);
  }
);

export default request