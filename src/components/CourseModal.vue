<template>
  <div v-if="show" class="modal-backdrop-custom" @click.self="$emit('close')">
    <div class="modal-box modal-sm-box">
      <div class="modal-header-custom">
        <h6 class="modal-title-custom">{{ isEdit ? 'Edit Course' : 'Add Course' }}</h6>
        <button class="btn-close-custom" @click="$emit('close')">✕</button>
      </div>
      <div class="modal-body-custom">
        <form @submit.prevent="handleSubmit" style="overflow: visible;">
          <div class="mb-3">
            <label class="form-label">Course Code</label>
            <input v-model="form.code" type="text" class="form-control form-control-sm" placeholder="e.g. 01418211" required />
          </div>
          <div class="mb-3">
            <label class="form-label">Course Name</label>
            <input v-model="form.name" type="text" class="form-control form-control-sm" placeholder="e.g. Algorithm Design" required />
          </div>
          <div class="mb-3">
            <label class="form-label">Credits</label>
            <input v-model.number="form.credits" type="number" min="1" max="6" class="form-control form-control-sm" required />
          </div>
          <div class="mb-3">
            <label class="form-label">Academic Year</label>
            <input v-model.number="form.year" type="number" class="form-control form-control-sm" required />
          </div>
          <div class="mb-3" style="position: relative; z-index: 10;">
            <label class="form-label">Semester</label>
            <CustomSelect 
              v-model="form.semester" 
              :options="semesters" 
              placeholder="-- Select Semester --"
              required
            />
          </div>
          <div class="mb-3" style="position: relative; z-index: 5;">
            <label class="form-label">Grade</label>
            <CustomSelect 
              v-model="form.grade" 
              :options="grades" 
              placeholder="-- Select Grade --"
              required
            />
          </div>
          <div class="d-flex justify-content-end gap-2 mt-4">
            <button type="button" class="btn btn-sm btn-light" @click="$emit('close')">Cancel</button>
            <button type="submit" class="btn btn-sm btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import CustomSelect from './CustomSelect.vue'
const props = defineProps({ show: Boolean, course: { type: Object, default: null } })
const emit = defineEmits(['close', 'save'])
const grades = ['A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F', 'W', 'S', 'U']
const semesters = ['First', 'Second', 'Summer']
const blankForm = () => ({ code: '', name: '', credits: 3, grade: '', year: new Date().getFullYear() + 543, semester: 'First' })
const form = ref(blankForm())
const isEdit = computed(() => !!props.course?.id)
watch(() => props.course, (val) => { form.value = val ? { ...val } : blankForm() })
watch(() => props.show, (val) => { if (val && !props.course) form.value = blankForm() })
function handleSubmit() { emit('save', { ...form.value }) }
</script>
