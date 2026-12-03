<template>
  <textarea
    v-model.lazy="value"
    :class="{
      'can-edit': onEdit,
      'hide-menu': hideMenu,
    }"
  ></textarea>
  <div
    v-if="props.tip"
    class="tip"
    :class="{
      'can-edit': onEdit,
      'hide-menu': hideMenu,
    }"
  >
    {{ $t(props.tip) }}
  </div>
  <div
    class="menu"
    :class="{
      'hide-menu': hideMenu,
      [`at-${props.buttonAt}`]: true,
    }"
    @click="onEdit = !onEdit"
  >
    <k-icon :id="onEdit ? 'save' : 'edit'" />
  </div>
</template>
<script setup lang="ts">
import KIcon from './icon.vue';
const value = defineModel({
  required: true,
  type: String,
});
const props = withDefaults(
  defineProps<{
    buttonAt?: 'top-right' | 'right' | 'left' | 'top-left';
    tip?: string;
  }>(),
  {
    buttonAt: 'top-right',
  }
);
const onEdit = ref(false);
const hideMenu = ref(false);
window.addEventListener('hideMenu', () => {
  hideMenu.value = true;
  onEdit.value = false;
});
window.addEventListener('showMenu', () => {
  hideMenu.value = false;
});
</script>
<style scoped lang="scss">
textarea {
  position: absolute;
  inset: 0;
  resize: none;
  outline: var(--font-color) solid 1px;
  background-color: var(--bg);
  font-size: 0.9em;
  opacity: 0;
  user-select: none;
  pointer-events: none;
  &.can-edit {
    opacity: 1;
    user-select: auto;
    pointer-events: auto;
  }
  &.hide-menu {
    opacity: 0;
    transition: 0;
  }
}
.tip {
  position: absolute;
  bottom: 100%;
  font-size: 0.8em;
  width: 100%;
  margin-bottom: 1px;
  opacity: 0;
  user-select: none;
  pointer-events: none;
  outline: var(--font-color) solid 1px;
  background-color: var(--font-color);
  color: var(--bg);
  &.can-edit {
    opacity: 1;
    user-select: auto;
    pointer-events: auto;
  }
  &.hide-menu {
    opacity: 0;
    transition: 0;
  }
}
.menu {
  position: absolute;
  font-size: min(1.8vw, 1.8vh, 1em);
  border: var(--font-color) solid 0.1em;
  transition: 0.3s;
  padding: 0.5em;
  cursor: pointer;
  &:hover {
    background-color: var(--font-color);
    & > * {
      color: var(--bg);
    }
  }
  &.hide-menu {
    opacity: 0;
    transition: 0;
  }
  &.at-top-right {
    bottom: 100%;
    right: 0;
  }
  &.at-right {
    left: 100%;
    top: 50%;
    margin-left: 0.5em;
    transform: translate(0, -50%);
  }
  &.at-left {
    right: 100%;
    top: 50%;
    margin-right: 0.5em;
    transform: translate(0, -50%);
  }
  &.at-top-left {
    bottom: 100%;
    left: 0;
  }
}
</style>
