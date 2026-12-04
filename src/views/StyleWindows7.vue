<template>
  <div class="top">
    <k-multi-line-text v-model="pageData.content" class="content"/>
  </div>
</template>
<script setup lang="ts">
import KCanEdit from '@/components/KCanEdit.vue';
import KMultiLineText from '@/components/KMultiLineText.vue';
import QRCode from 'qrcode';
import { decodePageData } from '@/scripts/uitl';

const props = defineProps<{ bgColor: string; fontColor: string; pageDataFromUrl?: string }>();

const pageData = reactive({
  content: `A problem has been detected and Windows has been shut down to prevent damage to your computer.

If this is the first time you've seen this stop error screen, restart your computer. If this screen appears again, follow these steps:

Check for virus on your computer. Remove any newly installed hard drives or hard drive controllers. Check your hard drive to make sure it is properly configured and terminated. Run CHKDSK /F to check for hard drive corruption, and then restart your computer.',

Technical information:

*** STOP: 0x0000007B (0xF7A9E524, 0xC0000034, 0x00000000, 0x00000000)`,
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
  align-items: start;
  font-size: max(2vw, 2vh);
  padding: 2.5em;
  height: 100%;
  width: 100%;
  box-sizing: border-box;
  row-gap: 2em;

  .content:deep(.multi-line-text) {
    row-gap: 2em;
  }
}
</style>
