<template>
  <div class="can-edit-box">
    <div class="content">
      <slot>
        <div class="can-edit-content">{{ value }}</div>
      </slot>
    </div>
    <div class="can-edit">
      <div
        class="edit-area"
        :class="{
          'can-edit': onEdit,
          'hide-menu': hideMenu,
        }"
      >
        <textarea v-model.lazy="value"></textarea>
        <div
          v-if="props.tip"
          class="edit-tip"
          :class="{
            [`menu-at-${props.buttonAt}`]: true,
          }"
        >
          {{ $t(props.tip) }}
        </div>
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
    </div>
  </div>
</template>
<script setup lang="ts">
import KIcon from './KIcon.vue';
const value = defineModel({
  required: true,
  type: String,
});
const props = withDefaults(
  defineProps<{
    buttonAt?: 'top-right' | 'right' | 'left' | 'top-left' | 'bottom' | 'top';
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
.can-edit-box {
  position: relative;
}
.edit-area {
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
textarea {
  position: absolute;
  inset: 0;
  resize: none;
  outline: var(--font-color) solid 1px;
  background-color: var(--bg);
  font-size: 0.9em;
}
.edit-tip {
  position: absolute;
  bottom: 100%;
  font-size: 0.8em;
  width: 100%;
  margin-bottom: 1px;

  outline: var(--font-color) solid 1px;
  background-color: var(--font-color);
  color: var(--bg);
  &.menu-at-top-left {
    bottom: unset;
    top: 100%;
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
  &.at-bottom {
    top: 100%;
    left: 50%;
    margin-top: 0.5em;
    transform: translate(-50%, 0);
  }
  &.at-top {
    bottom: 100%;
    left: 50%;
    margin-bottom: 0.5em;
    transform: translate(-50%, 0);
  }
}
</style>
