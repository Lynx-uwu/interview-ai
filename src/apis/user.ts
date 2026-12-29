import request from '@/utils/request'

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

// 定义后端响应类型
interface ServiceLoginResponse {
  code: number
  message: string
  data: LoginResponse // 注意：data 嵌套 LoginResponse
}

// 登录接口核心数据
interface LoginResponse {
  token: string
  currentAuthority: string
  status: string
  type: string
}

// 用户登录接口
export const loginAPI = (data: RegisterData): Promise<ServiceLoginResponse> => {
  return request.post<any, ServiceLoginResponse>('/h5/user/login', data)
}
