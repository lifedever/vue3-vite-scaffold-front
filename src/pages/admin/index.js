// 使用 Vite 的 import.meta.glob 动态导入 children 下所有一级子目录的 index.js
const modules = [];
const modulesMap = import.meta.glob('./children/*/index.js', { eager: true });
Object.values(modulesMap).forEach((mod) => {
  const m = mod.default;
  if (Array.isArray(m)) {
    modules.push(...m);
  } else if (m) {
    modules.push(m);
  }
});

export default [
  {
    name: 'Admin',
    path: '/admin',
    component: () => import('@/pages/admin/Index.vue'),
    children: modules,
  },
];
