<template>
  <div class="multi-line-text">
    <div class="paragraph" v-for="i of value.split('\n\n')" :key="i">{{ i }}</div>
    <k-can-edit v-model="value" :button-at="buttonAt" tip="ui.multi-line-text-edit-tip" />
  </div>
</template>
<script setup lang="ts">
import KCanEdit from './canEdit.vue';
const props = withDefaults(
  defineProps<{ buttonAt?: 'top-right' | 'right' | 'left' | 'top-left' }>(),
  {
    buttonAt: 'left',
  }
);
const value = defineModel({
  required: true,
  type: String,
});
</script>
<style scoped lang="scss">
.multi-line-text {
  position: relative;
  display: flex;
  flex-direction: column;
  .paragraph {
    white-space: pre-wrap;
  }
}
</style>
