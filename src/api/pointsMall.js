import network from "@/utils/network";

// 查询用户端所有已上架商品
export function getGoodsList(params) {
    return network.get(`/points/app/goods`, params)
}

// 查询用户端商品详情
export function getGoodsDetail(goodsId) {
    return network.get(`/points/app/goods/${goodsId}`)
}

// 查询当前用户的兑换订单
export function getExchangeOrderList(params) {
    return network.get(`/points/app/exchange-orders`, params)
}

// 查询当前用户的兑换订单详情
export function getExchangeOrderDetail(orderId) {
    return network.get(`/points/app/exchange-orders/${orderId}`)
}

// 提交兑换订单
export function createExchangeOrder(data) {
    return network.post(`/points/app/exchange-orders`, data)
}

// 确认领取兑换订单
export function receiveExchangeOrder(orderId) {
    return network.put(`/points/app/exchange-orders/${orderId}/receive`, {})
}

// 取消待确认兑换订单
export function cancelExchangeOrder(orderId) {
    return network.put(`/points/app/exchange-orders/${orderId}/cancel`, {})
}
