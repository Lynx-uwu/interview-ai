import request from '@/utils/request'
import type { ServiceResponse } from './common'

// 请求参数：username 和 password（注册/登录共用）
interface RegisterData {
  username: string
  password: string
}

// 注册接口
export const registerAPI = (data: RegisterData) => {
  // 1. 请求方式：post
  // 2. 请求地址：/h5/user/register
  // 3. 请求参数：username 和 password
  return request.post('/h5/user/register', data)
}

// 登录接口核心数据
interface LoginResponse {
  token: string
  currentAuthority: string
  status: string
  type: string
}

// 用户登录接口
export const loginAPI = (data: RegisterData): Promise<ServiceResponse<LoginResponse>> => {
  return request.post<any, ServiceResponse<LoginResponse>>('/h5/user/login', data)
}

// 用户信息
export interface UserInfo {
  id: string
  username: string
  name: string | null
  avatar: string
  createdAt: string
  updatedAt: string
}

// 获取当前用户信息
export const getUserInfoAPI = (): Promise<ServiceResponse<UserInfo>> => {
  return request.get('/h5/user/currentUser')
}

// 退出登录
export const logoutAPI = () => {
  return request.get('/h5/user/logout')
}
