import request from '@/utils/Request'
import qs from 'qs'

export function upload(data) {
  return request({
    url: '/system/application/upload/file',
    // url: `bu/problem/info/upload/file`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data,
  })
}
export function download(filePath) {
  return request({
    // url: '/bu/fileInfo/download/file/'+filePath,
    url: '/system/application/download/file' + filePath,
    method: 'get',
    responseType: 'blob',
  })
}
export function deleteFile(fileId) {
  return request({
    url: '/bu/fileInfo/delete/file/' + fileId,
    method: 'delete',
  })
}

/*新增故障申报*/
export function create(data, user) {
  return request({
    url: 'bu/problem/info/' + user,
    method: 'post',
    data: data,
  })
}

/*查询障申报列表*/
export function list(params) {
  return request({
    url: 'bu/problem/info/listByStatus',
    method: 'get',
    params: params,
    paramsSerializer: (params) => qs.stringify(params, { indices: false }),
  })
}

/*查询障申报*/
export function detail(id, params) {
  return request({
    url: 'bu/problem/info/detail/' + id,
    method: 'get',
    params: params,
    paramsSerializer: (params) => qs.stringify(params, { indices: false }),
  })
}

/*查询障申报待办列表*/
export function taskList(user, params) {
  return request({
    url: 'bu/problem/info/' + user + '/taskList',
    method: 'get',
    params: params,
    paramsSerializer: (params) => qs.stringify(params, { indices: false }),
  })
}

/*查询障申报待办数量*/
export function taskCount(user, params) {
  return request({
    url: 'bu/problem/info/' + user + '/taskCount',
    method: 'get',
    params: params,
    paramsSerializer: (params) => qs.stringify(params, { indices: false }),
  })
}

/*受理*/
export function accept(user, data) {
  return request({
    url: 'bu/problem/info/' + user + '/accept',
    method: 'put',
    data: data,
  })
}

/*指派*/
export function assign(user, data) {
  return request({
    url: 'bu/problem/info/' + user + '/assign',
    method: 'put',
    data: data,
  })
}

/*转派*/
export function transfer(user, data) {
  return request({
    url: 'bu/problem/info/' + user + '/transfer',
    method: 'put',
    data: data,
  })
}

/*接单*/
export function receive(user, data) {
  return request({
    url: 'bu/problem/info/' + user + '/receive',
    method: 'put',
    data: data,
  })
}

/*完单*/
export function complete(user, data) {
  return request({
    url: 'bu/problem/info/' + user + '/complete',
    method: 'put',
    data: data,
  })
}

// 所有系统类型及其关联数据
export function relationTree(params) {
  return request({
    url: `bu/deviceFault/info/relation/tree`,
    method: 'get',
    data: params,
  })
}

//查询所有类型 设备类型1 故障类型2 服务类型3
export function queryAll(params) {
  return request({
    url: '/bu/deviceFault/info/all',
    method: 'get',
    params: params,
  })
}
//获取工程师
export function getServiceUsers(params) {
  return request({
    url: '/bu/serviceUser/info/getServiceUsers',
    method: 'get',
    params: params,
  })
}

//评价
export function appraise(user, params) {
  return request({
    url: '/bu/problem/info/' + user + '/appraise',
    method: 'put',
    data: params,
  })
}

/*搜索查询申报列表*/
export function searchList(params) {
  return request({
    url: 'bu/problem/info/joinList',
    method: 'get',
    params: params,
    paramsSerializer: (params) => qs.stringify(params, { indices: false }),
  })
}

// 获取详情
export function getEnableForm(id, params) {
  return request({
    url: `bu/problem/setting/select/enable`,
    method: 'get',
    params: params,
  })
}
