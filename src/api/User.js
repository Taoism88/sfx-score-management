
import request from "@/utils/Request";
import qs from "qs";

// 查询用户列表
export function listUser(params) {
    return request({
        url: '/system/user/all',
        method: 'get',
        params: params,
        paramsSerializer: params => qs.stringify(params, {indices: false})

    })
}
export function listRoleUser(params) {
    return request({
        url: '/system/user/dictLabel/all',
        method: 'get',
        params: params,
        paramsSerializer: params => qs.stringify(params, {indices: false})
    })
}

/*查询用户*/
export function getUserInfo(user, params) {
    return request({
        url: '/system/user/detail/' + user,
        method: 'get',
        params: params,
        paramsSerializer: params => qs.stringify(params, {indices: false})

    })
}


//
export function appLogin(data){
    return request({
        url: '/app/login',
        headers: {
            isToken: false
        },
        method: 'post',
        data: data
    })
}

//查询是否是一二三工程师
export function isServiceUser(type) {
    return request({
        url: 'bu/serviceUser/info/isServiceUser/'+type,
        method: 'get'

    })
}

