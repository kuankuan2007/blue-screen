import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import colors from '@/scripts/colors';
import fonts from '@/scripts/fonts';
export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/windows10' },
  {
    path: '/windows11',
    component: () => import('@/views/StyleWindows11.vue'),
    meta: {
      title: 'Windows 11',
      isStyleView: true,
      bgColor: colors.windowsInsider.value,
      contentFont: 'microsoftYahei',
    },
  },
  {
    path: '/windows10',
    component: () => import('@/views/StyleWindows10.vue'),
    meta: {
      title: 'Windows 10',
      isStyleView: true,
      bgColor: colors.windowsNow.value,
      contentFont: 'microsoftYahei',
    },
  },
  {
    path: '/windows7',
    component: () => import('@/views/StyleWindows7.vue'),
    meta: {
      title: 'Windows 7',
      isStyleView: true,
      bgColor: colors.windows7.value,
      contentFont: 'customWindows7Like',
    },
  }, {
    path: '/windows-longhorn',
    component: () => import('@/views/StyleWindowsLonghorn.vue'),
    meta: {
      title: 'Windows Longhorn',
      isStyleView: true,
      bgColor: colors.windowsLonghorn.value,
      contentFont: 'ibmVga16px',
      visibleFontColors: {
        dark: '#000000',
        light: '#c3c3c3',
      }
    },
  },
  {
    path: '/windows95',
    component: () => import('@/views/StyleWindows95.vue'),
    meta: {
      title: 'Windows 95',
      isStyleView: true,
      bgColor: colors.windowsOld.value,
      contentFont: 'ibmVga16px',
    },
  },
  {
    path: '/windows3',
    component: () => import('@/views/StyleWindows3.vue'),
    meta: {
      title: 'Windows 3',
      isStyleView: true,
      bgColor: colors.windowsOld.value,
      contentFont: 'ibmVga16px',
    },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];
export const router = createRouter({
  history: createWebHistory(),
  routes,
});
