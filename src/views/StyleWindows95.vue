<template>
  <div class="top">
    <div class="title">
      <k-can-edit v-model="pageData.title" button-at="left" />
      <div class="title-text">{{ pageData.title }}</div>
    </div>
    <div class="content">
      <div class="tip">
        <k-can-edit v-model="pageData.tip" button-at="left" />
        <div>{{ pageData.tip }}</div>
      </div>
      <KTextList v-model="pageData.steps" button-at="left" />
    </div>
    <div class="continue">
      <k-can-edit v-model="pageData.continue" button-at="left" />
      <div>{{ pageData.continue }}</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import kCanEdit from '@/components/canEdit.vue';
import MultiLineText from '@/components/multiLineText.vue';
import KTextList from '@/components/KTextList.vue';
import QRCode from 'qrcode';
import { decodePageData } from '@/scripts/uitl';

const props = defineProps<{ bgColor: string; fontColor: string; pageDataFromUrl?: string }>();

const pageData = reactive({
  title: 'Windows',
  tip: 'A fatal exception 0E has occurred at 0028:C002AD13 in VXD VFAT(01) + 0000A3D7.  The current application will be terminated.',
  steps:
    'Press any key to terminate the current application.\n\nPress CTRL+ALT+DEL again to restart your computer.\nYou will lose any unsaved information in this application.',
  continue: 'Press any key to continue',
});

// @ts-expect-error 2551
window.pageData = pageData;

onMounted(() => {
  if (props.pageDataFromUrl) {
    decodePageData(pageData, props.pageDataFromUrl);
  }
});
</script>
<style scoped lang="scss">
.top {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: max(2vw, 2vh);
  padding: 2em;
  height: 100%;
  width: 100%;
  box-sizing: border-box;
  row-gap: 2em;

  & > div {
    position: relative;
  }
  &:deep(*) {
    font-family: 'IBM VGA', 'Microsoft YaHei', sans-serif;
  }
  .title-text {
    background-color: var(--font-color);
    color: var(--bg);
    padding: 0 0.5em;
  }
  .content {
    display: flex;
    flex-direction: column;
    row-gap: 2em;
    padding: 0 2em;
    .tip {
      position: relative;
    }
  }
}
</style>
