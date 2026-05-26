let sysId = ''
switch (process.env.NODE_ENV) {
  case 'development':
    sysId = 'pointsManagement' // 生产
    // sysId = 'shyb_zfbz' //本地
    // sysId = 'pointsManagement_test' // 测试
    break
  case 'test':
    // sysId = 'pointsManagement' // 生产
    sysId = 'pointsManagement_test' // 测试
    break
  case 'production':
    // sysId = 'pointsManagement' // 生产
    sysId = 'pointsManagement_prd' // 测试
    break
  default:
    sysId = 'pointsManagement_test' // 测试
  //   sysId = 'shyb_zfbz' //本地
  //   sysId = 'shyb' // 生产
}

module.exports = {
  sysId,
  //生产
  // appid: '3760384-4677632',
  // secret: '3A1CA38FF63558D5EE3B5185AE01595D'
  //测试
  appid: '16638720-5267456',
  secret: '60A843FF42E0AFDD1050749D92C7E58E'
}
