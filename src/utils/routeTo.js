
import Router from 'vue-router';
import router from '../router/index';

const routerPush = Router.prototype.push;
Router.prototype.push = function push(location) {
  return routerPush.call(this, location).catch(error => error);
};
/**
 * level 路由层级
 * info 携带信息
* */
const routeTo = ({ level, info, basePath }) => {
  if (!basePath) basePath = '';
  switch (level) {
    case 'firstRoute':
      basePath += `/${level}/${info.pageName}`;
      break;
    case 'secondRoute':
      if (!info.detailId) {
        basePath = `/firstRoute/${info.pageName}/${level}/${info.pageName}`;
      } else {
        basePath = `/firstRoute/${info.pageName}/${level}/${info.detailId}`;
      }
      break;
    default:
      basePath = '/firstRoute/home';
  }
  router.push({ path: basePath, query: info.query });
};

export default routeTo;
