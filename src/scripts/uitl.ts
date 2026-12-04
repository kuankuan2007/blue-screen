import Color, { type ColorInstance } from 'color';

export function getVisibleColor(
  bgColor: ColorInstance | string,
  choice: {
    dark: string;
    light: string;
  } = {
    dark: '#000000',
    light: '#ffffff',
  }
) {
  if (typeof bgColor === 'string') {
    bgColor = Color(bgColor);
  }
  return bgColor.isDark() ? Color(choice.light) : Color(choice.dark);
}
export function decodePageData(pageData: Record<string, any>, data?: string) {
  if (typeof data !== 'string') {
    return;
  }
  const _data = JSON.parse(data);
  if (typeof _data !== 'object') {
    return;
  }
  for (const key in _data) {
    if (key in pageData) {
      pageData[key] = _data[key];
    }
  }
}
export const copyText = (() => {
  if (navigator.clipboard) {
    return (text: string) => navigator.clipboard.writeText(text);
  }
  return (text: string) => {
    const ele = document.createElement('input');
    ele.value = text;
    document.body.appendChild(ele);
    ele.select();
    document.execCommand('copy');
    document.body.removeChild(ele);
  };
})();
