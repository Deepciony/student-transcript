<template>
  <div class="custom-select-wrapper" ref="selectRef" :style="{ width: width, zIndex: isOpen ? 100 : 1 }">
    <select 
      class="visually-hidden" 
      :required="required" 
      :value="modelValue" 
      @change="$emit('update:modelValue', $event.target.value)"
      tabindex="-1"
    >
      <option value=""></option>
      <option :value="modelValue" v-if="modelValue">{{ modelValue }}</option>
    </select>

    <div 
      class="custom-select-trigger" 
      :class="[{ 'is-open': isOpen }, inputClass]"
      @click="isOpen = !isOpen"
    >
      <span class="selected-text" :class="{ 'text-muted': !modelValue }">{{ selectedLabel }}</span>
      <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
        <path fill="none" stroke="#60a5fa" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 5l6 6 6-6"/>
      </svg>
    </div>
    
    <transition name="dropdown">
      <ul v-if="isOpen" class="custom-dropdown-menu">
        <li 
          v-for="opt in normalizedOptions" 
          :key="opt.value"
          class="custom-dropdown-item"
          :class="{ active: String(opt.value) === String(modelValue) }"
          @click="selectOption(opt)"
        >
          {{ opt.label }}
        </li>
      </ul>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  options: {
    type: Array,
    default: () => []
  },
  placeholder: {
    type: String,
    default: '-- Select --'
  },
  width: {
    type: String,
    default: '100%'
  },
  inputClass: {
    type: String,
    default: 'form-select form-select-sm'
  },
  required: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

const isOpen = ref(false)
const selectRef = ref(null)

const normalizedOptions = computed(() => {
  const opts = props.placeholder ? [{ label: props.placeholder, value: '' }] : []
  const mapped = props.options.map(opt => {
    if (typeof opt === 'object') {
      return { label: opt.label || opt.text, value: opt.value }
    }
    return { label: String(opt), value: opt }
  })
  return [...opts, ...mapped]
})

const selectedLabel = computed(() => {
  const found = normalizedOptions.value.find(o => String(o.value) === String(props.modelValue))
  return found ? found.label : props.placeholder
})

function selectOption(opt) {
  emit('update:modelValue', opt.value)
  emit('change', opt.value)
  isOpen.value = false
}

function handleClickOutside(event) {
  if (selectRef.value && !selectRef.value.contains(event.target)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.custom-select-wrapper {
  position: relative;
  display: inline-block;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.custom-select-trigger {
  display: flex !important;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  user-select: none;
  background-image: none !important;
  padding-right: 12px;
}

.selected-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-right: 8px;
}

.arrow-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.custom-select-trigger.is-open {
  border-color: var(--primary) !important;
  box-shadow: 0 0 0 3px rgba(59,130,246,.18), 0 0 12px rgba(59,130,246,.12) !important;
  background-color: rgba(1,7,20,.8) !important;
}

.custom-select-trigger.is-open .arrow-icon {
  transform: rotate(180deg);
}

.custom-dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  min-width: 100%;
  width: max-content;
  z-index: 1000;
  margin: 0;
  padding: 6px;
  list-style: none;
  background: rgba(2, 12, 30, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(59,130,246,.3);
  border-radius: var(--radius);
  box-shadow: 0 10px 40px rgba(0,0,0,.6), 0 4px 10px rgba(59,130,246,.15);
  max-height: 240px;
  overflow-y: auto;
  text-align: left;
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}

.custom-dropdown-menu::-webkit-scrollbar {
  display: none; /* Chrome, Safari and Opera */
}

.custom-dropdown-item {
  padding: 8px 12px;
  font-size: 0.9rem;
  color: var(--text-dim);
  cursor: pointer;
  border-radius: 6px;
  transition: background-color 0.15s, color 0.15s;
  font-family: var(--font-body);
}

.custom-dropdown-item:hover {
  background-color: rgba(59,130,246,.15);
  color: var(--text);
}

.custom-dropdown-item.active {
  background-color: rgba(59,130,246,.25);
  color: #fff;
  font-weight: 600;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.2s, transform 0.2s cubic-bezier(.34,1.56,.64,1);
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
