<template>
  <div class="top">
    <k-can-edit v-model="pageData.tip" button-at="right" class="bsod-tip">
      <div>{{ pageData.tip }}</div>
    </k-can-edit>

    <k-can-edit v-model="pageData.complete" button-at="right" class="complete">
      <div>{{ pageData.complete }}</div>
    </k-can-edit>

    <k-can-edit v-model="pageData.stopCode" button-at="top-left" class="stop-code">
      <div>{{ pageData.stopCode }}</div>
    </k-can-edit>

    <k-can-edit v-model="pageData.whatFailed" button-at="right" class="what-failed">
      <div>{{ pageData.whatFailed }}</div>
    </k-can-edit>
  </div>
</template>
<script setup lang="ts">
import { decodePageData } from '@/scripts/uitl';

import KCanEdit from '@/components/KCanEdit.vue';

const props = defineProps<{ bgColor: string; fontColor: string; pageDataFromUrl?: string }>();

const pageData = reactive({
  tip: 'Your device ran into a problem and needs to restart.',
  complete: '24% complete',
  stopCode: 'Stop code: KFC_ERROR',
  whatFailed: 'What failed: kuankuan.sys',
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
  justify-content: start;
  align-items: center;
  font-size: min(1.8vw, 1.8vh);
  height: 100%;
  width: 100%;

  .bsod-tip {
    margin-top: auto;
    font-size: min(1.6em, 8vw);
    position: relative;

    &:deep(p) {
      margin: 0;
    }
  }

  .complete {
    font-size: min(1.6em, 8vw);
    margin-top: 0.3em;
    position: relative;
  }
  .stop-code {
    position: relative;

    margin-top: auto;
  }
  .what-failed {
    position: relative;

    margin-bottom: 1.8em;
  }
}
</style>
