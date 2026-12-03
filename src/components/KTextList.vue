<template>
  <div class="text-list">
    <k-can-edit v-model="value" button-at="left" />
    <div v-for="i of value.split('\n\n')" :key="i" class="list-item">
      <div class="list-marker">*</div>
      <div class="list-content">{{ i }}</div>
    </div>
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
.text-list {
  position: relative;
  .list-item {
    display: flex;
    justify-content: flex-start;
    gap: 0.8em;
    .list-marker {
      flex: 0 0 auto;
      width: 1em;
    }
    .list-content {
      flex: 1 1 auto;
      white-space: pre-wrap;
    }
  }
}
</style>
