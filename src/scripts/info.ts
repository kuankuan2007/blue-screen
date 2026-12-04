import KInfoDialog from '@/components/KInfoDialog.vue';
import i18nInstance from '@/i18n';

export function showInfoDialog(
  content: string,
  title: string = i18nInstance.t('message.info'),
  icon: string = 'info',
  canCancel: boolean = true
) {
  return new Promise<string>((res) => {
    const ele = document.createElement('div');
    document.body.appendChild(ele);
    const app = createApp(KInfoDialog, {
      canCancel,
      title,
      icon,
      content,
      onClose: (e: string) => {
        app.unmount();
        document.body.removeChild(ele);
        res(e);
      },
    });
    app.mount(ele);
  });
}
export function showInfo(content: string, title?: string) {
  showInfoDialog(content, title, 'info');
}
