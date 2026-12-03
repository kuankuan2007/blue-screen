<template>
  <div>
    <p v-for="i of value.split('\n')">{{ i }}</p>
    <k-can-edit v-model="value" :button-at="buttonAt" />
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
div {
  position: relative;
}
</style>
