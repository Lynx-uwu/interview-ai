import request from '@/utils/request'
import type { ServiceResponse } from './common'

// 获取面经列表参数
export interface ArticlesParams {
  current?: number
  keyWord?: string
  pageSize?: number
  sorter?: string
  stem?: string
}

// 获取面经列表返回数据
export interface ArticlesResponse {
  current: number
  pageSize: number
  pageTotal: number
  rows: ArticleRowItem[] // 文章列表
  total: number
}

// 文章列表项
export interface ArticleRowItem {
  id: string
  avatar: string
  collectFlag: number
  content: string
  createdAt: string
  creator: string
  likeCount: number
  likeFlag: number
  stem: string
  views: number
}

// 文章列表接口
export const getArticlesAPI = (
  params: ArticlesParams,
): Promise<ServiceResponse<ArticlesResponse>> => {
  return request.get('/h5/interview/query', {
    // 接口文档的 query 参数，在 axios 中，通过 params 配置项传递
    params: {
      current: params.current || 1,
      pageSize: params.pageSize || 10,
      sorter: params.sorter, // 排序字段 => 传"weight_desc" 获取推荐，"不传" 获取最新
    },
  })
}

// 获取面经详情接口
export const getArticleDetailAPI = (id: string): Promise<ServiceResponse<ArticleRowItem>> => {
  return request.get('/h5/interview/show', {
    params: { id },
  })
}

// 操作类型：点赞 / 收藏
const OPT_TYPE = {
  LIKE: 1, // 点赞
  COLLECT: 2, // 收藏
}

// 点赞/取消点赞接口
export const updateLikeAPI = (id: string) => {
  return request.post('/h5/interview/opt', { id, optType: OPT_TYPE.LIKE })
}

// 收藏/取消收藏接口
export const updateCollectAPI = (id: string) => {
  return request.post('/h5/interview/opt', { id, optType: OPT_TYPE.COLLECT })
}

// 收藏/点赞列表查询参数
export interface OptListParams {
  optType: number // 操作类型：1点赞 2收藏
  page?: number
  pageSize?: number
}

// 收藏/点赞列表返回数据
export interface OptListResponse {
  current: number
  total: number
  pageTotal: number
  rows: ArticleRowItem[]
}

// 收藏/点赞题目列表查询接口
export const getOptListAPI = (
  params: OptListParams,
): Promise<ServiceResponse<OptListResponse>> => {
  return request.get('/h5/interview/opt/list', {
    params: {
      optType: params.optType,
      page: params.page || 1,
      pageSize: params.pageSize || 10,
    },
  })
}

// 写帖子（创建/编辑）表单数据
export interface ArticleFormData {
  stem: string
  content: string
}

// 创建面经接口
export const createArticleAPI = (
  data: ArticleFormData,
): Promise<ServiceResponse<{ id: string }>> => {
  return request.post('/admin/interview/create', data)
}

// 更新面经接口
export const updateArticleAPI = (
  data: ArticleFormData & { id: string },
): Promise<ServiceResponse<{ total: number }>> => {
  return request.put('/admin/interview/update', data)
}

// 删除面经接口
export const removeArticleAPI = (id: string): Promise<ServiceResponse<{ total: number }>> => {
  return request.delete('/admin/interview/remove', { data: { id } })
}
