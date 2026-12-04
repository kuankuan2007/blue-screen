<template>
  <div class="top">
    <k-can-edit v-model="pageData.header" class="header" button-at="bottom">
      <div class="header-text">{{ pageData.header }}</div>
    </k-can-edit>
    <div class="content-box">
      <k-can-edit v-model="pageData.title" class="title" button-at="top-left">
        <div class="title-text">{{ pageData.title }}</div>
      </k-can-edit>
      <div class="content">
        <div class="status">
          <div class="status-text">Status:</div>
          <k-can-edit v-model="pageData.status" class="status-content" button-at="top-left" />
        </div>
        <div class="info">
          <div class="info-text">Info:</div>
          <k-can-edit v-model="pageData.info" class="info-content" button-at="top-left" />
        </div>
      </div>
      <k-multi-line-text v-model="pageData.tip" class="bsod-tip" button-at="top-left" />
    </div>
    <k-can-edit v-model="pageData.footer" class="footer" button-at="top">
      <div class="footer-text">{{ pageData.footer }}</div>
    </k-can-edit>
  </div>
</template>
<script setup lang="ts">
import KCanEdit from '@/components/KCanEdit.vue';
import KMultiLineText from '@/components/KMultiLineText.vue';
import { decodePageData } from '@/scripts/uitl';

const props = defineProps<{ bgColor: string; fontColor: string; pageDataFromUrl?: string }>();

const pageData = reactive({
  header: 'Windows Boot Error',
  title: 'Windows Boot Manager has experienced a problem.',
  status: '0xc000000f',
  info: 'An error occurred transferring exectuion.',
  tip: `You can try to recover the system with the Microsoft Windows System Recovery Tools. (You might need to restart the system manually.)

If the problem continues, please contact your system administrator ir computer manufacturer.`,
  footer: 'SPACE=Continue',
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
$global-font-color: #adadad;
.top {
  display: flex;
  flex-direction: column;
  justify-content: stretch;
  align-items: stretch;
  font-size: max(2vw, 2vh);
  height: 100%;
  width: 100%;
  box-sizing: border-box;
  .header,
  .footer {
    background-color: $global-font-color;
    padding: 0.05em 0;
  }
  .header-text,
  .footer-text {
    color: var(--bg);
  }
  .header {
    text-align: center;
  }
  .footer {
    margin-top: auto;
    padding-left: 0.5em;
    text-align: start;
  }
  .title {
    margin-top: 1.1em;
  }
  .content {
    display: flex;
    flex-direction: column;
    row-gap: 3.6em;
    margin-left: 2.2em;
    margin-top: 2.4em;
    .status,
    .info {
      display: flex;
      flex-direction: row;
      column-gap: 1em;
      align-items: center;
    }
  }
  .bsod-tip {
    margin-top: 4em;
    &:deep(.multi-line-text) {
      row-gap: 1.5em;
    }
  }
  .title-text,
  .status-text,
  .info-text,
  .bsod-tip:deep(.paragraph) {
    color: $global-font-color;
  }
}
</style>
