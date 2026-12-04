<template>
  <k-can-edit v-model="value" :button-at="buttonAt" tip="ui.multi-line-text-edit-tip">
    <div class="multi-line-text">
      <div class="paragraph" v-for="i of value.split('\n\n')" :key="i">{{ i }}</div>
    </div>
  </k-can-edit>
</template>
<script setup lang="ts">
import KCanEdit from '@/components/KCanEdit.vue';
const props = withDefaults(
  defineProps<{ buttonAt?: 'top-right' | 'right' | 'left' | 'top-left' | 'bottom' | 'top' }>(),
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
  display: flex;
  flex-direction: column;
  .paragraph {
    white-space: pre-wrap;
  }
}
</style>
