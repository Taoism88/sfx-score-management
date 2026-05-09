import request from '@/utils/Request'
import qs from 'qs'
// /depart/approve/app/insert
export function insert(data) {
  return request({
    url: `/api/depart/approve/app/insert`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data: data
  })
}

