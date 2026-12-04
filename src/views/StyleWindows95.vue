<template>
  <div class="top">
    <k-can-edit v-model="pageData.title" button-at="left" class="title">
      <div class="title-text">{{ pageData.title }}</div>
    </k-can-edit>

    <div class="content">
      <k-can-edit v-model="pageData.tip" button-at="left" class="bsod-tip">
        <div>{{ pageData.tip }}</div>
      </k-can-edit>

      <k-text-list v-model="pageData.steps" button-at="left" />
    </div>
    <k-can-edit class="continue" v-model="pageData.continue" button-at="left">
      <div>{{ pageData.continue }}</div>
    </k-can-edit>
  </div>
</template>
<script setup lang="ts">
import KCanEdit from '@/components/KCanEdit.vue';
import KTextList from '@/components/KTextList.vue';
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
    .bsod-tip {
      position: relative;
    }
  }
}
</style>
