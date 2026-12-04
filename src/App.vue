<template>
  <div
    class="screen"
    :style="{
      '--bg': bgColor,
      '--font-color': fontColor,
      '--content-font': fonts[contentFont as keyof typeof fonts]?.value || 'unset',
    }"
  >
    <router-view
      :bg-color="bgColor"
      :font-color="fontColor"
      :page-data-from-url="pageDataFromUrl"
      ref="mainBox"
      class="main-box"
    />
  </div>
  <k-menu
    v-model:bg-color="bgColor"
    v-model:font-color="fontColor"
    :auto-font-color="autoFontColor"
    v-model:content-font="contentFont"
    @copy-link="copyLinks"
  />
</template>
<script setup lang="ts">
import { RouterView } from 'vue-router';
import Color from 'color';
import KMenu from '@/components/KMenu.vue';
import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';
import { getVisibleColor, copyText } from './scripts/uitl';
import { router } from './router';
import { showInfo } from '@/scripts/info';
import i18nInstance from '@/i18n/index';
import fonts from './scripts/fonts';

const bgColor = ref('#0177d7');
const fontColor = ref('#ffffff');
const autoFontColor = ref(true);
const pageDataFromUrl = ref('');
const contentFont = ref("unset");

function trySet<T>(refValue: Ref<T>, newValues: T[]): boolean {
  for (const newValue of newValues) {
    if (newValue !== undefined) {
      try {
        refValue.value = newValue;
        return true;
      } catch {
        console.log(`Failed to set value: ${newValue}`);
      }
    }
  }
  return false;
}

router.afterEach((to) => {
  const decodeResult = decodeUrl();
  const formMeta = to.meta ? {
    bgColor: to.meta.bgColor as string,
    contentFont: to.meta.contentFont as string,
  } : {};
  trySet(bgColor, [decodeResult.bgColor, formMeta.bgColor]);
  trySet(contentFont, [decodeResult.contentFont, formMeta.contentFont]);

  trySet(fontColor, [decodeResult.fontColor]);
  trySet(autoFontColor, [decodeResult.autoFontColor]);
  trySet(pageDataFromUrl, [decodeResult.pageDataFromUrl]);
});

function decodeUrl(): {
  bgColor?: string;
  fontColor?: string;
  autoFontColor?: boolean;
  contentFont?: string;
  pageDataFromUrl?: string;
} {
  const nowUrl = new URL(window.location.href);
  const contentFont = nowUrl.searchParams.get('c');
  return {
    bgColor: nowUrl.searchParams.get('b') || void 0,
    fontColor: nowUrl.searchParams.get('f') || void 0,
    autoFontColor: nowUrl.searchParams.get('a') === 'true' || void 0,
    contentFont: contentFont && contentFont in fonts ? contentFont : void 0,
    pageDataFromUrl: decompressFromEncodedURIComponent(nowUrl.searchParams.get('d') || ''),
  };
}
onMounted(() => {
  decodeUrl();
});
function copyLinks() {
  const target = new URL(window.location.href);

  if (fontColor.value === getVisibleColor(bgColor.value).hex()) {
    target.searchParams.set('a', 'true');
  } else {
    target.searchParams.set('a', 'false');
    target.searchParams.set('f', encodeURI(Color(fontColor.value).hex()));
  }
  target.searchParams.set('c', encodeURI(contentFont.value));
  target.searchParams.set('b', encodeURI(Color(bgColor.value).hex()));
  target.searchParams.set(
    'd',
    // @ts-ignore
    compressToEncodedURIComponent(JSON.stringify(window.pageData || {}))
  );
  copyText(target.href);
  showInfo(i18nInstance.t('message.linkCopied'));
}
</script>
<style scoped lang="scss">
.screen {
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  inset: 0;
  background-color: var(--bg);
  &:deep(*),
  .menu-box:deep(*) {
    color: var(--font-color);
    font-family: var(--content-font);
  }
}
</style>
