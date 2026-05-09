import request from '@/utils/Request'
import network from '@/utils/network'
import qs from 'qs'
// 获取icon权限
export function visible(params) {
  return network.get(`/system/mobile-menu/visible`, params)
}
// 提交表单
export function startTask(data) {
  return network.post(`/currencyTask/startTask`, data)
}
// 我要查-待审批
export function todo(params) {
  return network.get(`/currencyTask/todo`, params)
}
// 我要查-我的申请
export function myApply(params) {
  return network.get(`/currencyTask/myApply`, params)
}
// 我要查-历史
export function history(params) {
  return network.get(`/currencyTask/history`, params)
}
// 我要查-申请详情
export function detail(params) {
  return network.get(`/currencyTask/task/detail/${params}`)
}
// 审批
export function nextTask(data) {
  return network.post(`/currencyTask/nextTask`, data)
}
// 上传文件
export function fileUpload(data, config) {
  return network.post(`/bu/fileInfo/upload/file`, data, config)
}
