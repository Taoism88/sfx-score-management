import network from "@/utils/network";

// 查询用户端所有已上架商品
export function getGoodsList(params) {
    return network.get(`/points/app/goods`, params)
}

// 查询用户端商品详情
export function getGoodsDetail(goodsId) {
    return network.get(`/points/app/goods/${goodsId}`)
}