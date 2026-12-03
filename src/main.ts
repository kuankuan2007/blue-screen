import './style/main.scss';
import App from './App.vue';
import { router } from './router';
import i18nInstance from './i18n';

const app = createApp(App);
app.use(router);
app.use(i18nInstance.i18n);
app.mount('#app');
