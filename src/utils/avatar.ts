import defaultAvatar from '@/assets/default-avatar.png'

// 处理头像地址
// 接口返回的头像地址是 http:// 时，https 页面（如 GitHub Pages）下会被浏览器当混合内容拦截/升级失败，
// 这种情况直接使用本地默认头像，避免控制台报错
export const getAvatarUrl = (url?: string | null): string => {
  if (!url) return defaultAvatar
  if (location.protocol === 'https:' && url.startsWith('http://')) return defaultAvatar
  return url
}
