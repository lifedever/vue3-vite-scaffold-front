import Login from '@/pages/login/index.js';
import Admin from '@/pages/admin/index.js';
import Version from '@/pages/version/index.js';
import ServerError from '@/pages/server-error/index.js';

const constantRoutes = [
  {
    name: 'Index',
    path: '/',
    redirect: '/admin',
  },
]
  .concat(Login)
  .concat(Admin)
  .concat(Version)
  .concat(ServerError)

export default constantRoutes;
