import network from '@/utils/network'

// 查询当前用户积分账户摘要
export function getPointsSummary(params) {
  return network.get(`/points/app/account/summary`, params)
}
// 查询当前用户积分流水汇总
export function getLedgersList(params) {
  return network.get(`/points/app/ledgers/list`, params)
}
