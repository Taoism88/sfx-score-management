import network from '@/utils/network'

// 查询当前用户积分账户摘要
export function getPointsSummary(params) {
  return network.get(`/points/app/account/summary`, params)
}
// 查询当前用户积分流水汇总
export function getLedgersList(params) {
  return network.get(`/points/app/ledgers/list`, params)
}
// 查询我的反馈记录
export function getFeedbacksList(params) {
  return network.get(`/points/app/feedbacks/list`, params)
}
// 提交建议反馈
export function submitFeedback(params) {
  return network.post(`/points/app/feedbacks/submit`, params)
}
// 获取规则html
export function getRulesHtml(params) {
  return network.get(`/points/app/rule-doc`, params)
}
// 查询当前登录用户今日签到状态接口
export function getSignInStatus(params) {
  return network.get(`/points/app/signIn/status`, params)
}
// 当前登录用户每日签到
export function signIn(params) {
  return network.post(`/points/app/signIn`, params)
}

// 查询已上架的问卷列表
export function getSurveyList(params) {
  return network.get(`/points/app/link/list`, params)
}
