import projectConfig from '../../project.config'
import network from './network'
import store from '../store/store.config'
import AESUtil from '@/utils/AESUtil'
import router from '../router'

const GetQueryString = (name) => {
  const reg = new RegExp(`(^|&)${name}=([^&]*)(&|$)`)
  const r = window.location.search.substr(1).match(reg)
  if (r != null) {
    return unescape(r[2])
  }
  return null
}

const bluePrintLogin = () =>
  new Promise((resolve) => {
    let redirect_uri = `${window.location.origin}/`
    if (
      process.env.NODE_ENV == 'production' ||
      process.env.NODE_ENV == 'test'
    ) {
      redirect_uri = `${window.location.origin}/${projectConfig.sysId}/` // 生产
    }
    if (!GetQueryString('code')) {
      window.location.href = `https://comacplus.e.lanxin.cn:10443/user/passport/oauth2/authorize/?appid=${
        projectConfig.appid
      }&response_type=code&scope=basic_userinfor&state=${Math.floor(
        Math.random() * 1000
      )}&redirect_uri=${redirect_uri}`
    } else if (!sessionStorage.getItem('shybLogin')) {
      //sessionStorage.clear()
      //localStorage.clear()
      // apptoken
      network
        .get(
          `/v1/apptoken/create?grant_type=client_credential&appid=${projectConfig.appid}&secret=${projectConfig.secret}`
        )
        .then((res) => {
          if (res.errCode === 0) {
            // usertoken
            network
              .get(
                `/v1/usertoken/create?app_token=${
                  res.data.appToken
                }&grant_type=authorization_code&code=${GetQueryString(
                  'code'
                )}&redirect_uri=${redirect_uri}`
              )
              .then((resq) => {
                // usersInfo
                network
                  .get(
                    `/v1/users/fetch?app_token=${res.data.appToken}&user_token=${resq.data.userToken}`
                  )
                  .then((userInfoToken) => {
                    if (userInfoToken.errCode === 0) {
                      // usersInfoDetails
                      Promise.all([
                        network.get(
                          `/v1/staffs/:${userInfoToken.data.staffId}/infor/fetch?app_token=${res.data.appToken}&user_token=${resq.data.userToken}`
                        ),
                        network.get(
                          `/v1/staffs/:${userInfoToken.data.staffId}/departmentancestors/fetch?app_token=${res.data.appToken}`
                        ),
                      ]).then((userInfoDetail) => {
                        if (
                          userInfoDetail[0].errCode === 0 &&
                          userInfoDetail[1].errCode === 0
                        ) {
                          // 存入用户的人员信息和组织信息方便后续拿取
                          store.commit('saveUserInfo', userInfoDetail[0].data)
                          store.commit(
                            'saveUserOrgDetail',
                            userInfoDetail[1].data
                          )
                          const userInfoRes = userInfoDetail[0].data
                          const userName = userInfoRes.employeeNumber
                          // 做一层若依后台的登陆
                          network
                            .post('/app/login', {
                              userName,
                              password: AESUtil.aesEncrypt(userName),
                            })
                            .then((appRes) => {
                              if (appRes.code === 200) {
                                // 存储项目用户
                                store.commit('saveUserDetail', appRes)
                                sessionStorage.setItem('token', appRes.token)
                                sessionStorage.setItem('shybLogin', true)

                                let toPath = sessionStorage.getItem('toPath');
                                 if (toPath) {
                                   resolve(toPath);
                                 } else {
                                   resolve(appRes);
                                 }

                              } else {
                                Toast.fail({
                                  duration: 1000,
                                  forbidClick: true,
                                  message: appRes.msg,
                                })
                              }
                            })
                        }
                      })
                    }
                  })
              })
          }
        })
    }
  })
export default bluePrintLogin
