import request from "@/utils/Request";
import qs from "qs";

// 查询用户列表
export function getAccessToken() {
    return request({
        url: '/bu/problem/info/lanXin/token',
        method: 'get',
        paramsSerializer: params => qs.stringify(params, {indices: false})

    })
}
