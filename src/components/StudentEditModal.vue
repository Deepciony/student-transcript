<template>
  <div v-if="show" class="modal-backdrop-custom" @click.self="$emit('close')">
    <div class="modal-box">
      <div class="modal-header-custom">
        <h6 class="modal-title-custom">Edit Student Profile</h6>
        <button class="btn-close-custom" @click="$emit('close')">✕</button>
      </div>
      <div class="modal-body-custom">
        <form @submit.prevent="handleSubmit">
          <div class="mb-3 text-center">
            <img :src="preview || defaultAvatar" class="form-avatar mb-2" alt="preview" />
            <div>
              <label class="btn btn-sm btn-outline-secondary">
                Select Image
                <input type="file" accept="image/*" hidden @change="onFile" />
              </label>
            </div>
          </div>
          <div class="row mb-3">
            <div class="col">
              <label class="form-label">First Name</label>
              <input v-model="form.firstName" type="text" class="form-control form-control-sm" required />
            </div>
            <div class="col">
              <label class="form-label">Last Name</label>
              <input v-model="form.lastName" type="text" class="form-control form-control-sm" required />
            </div>
          </div>
          <div class="mb-3">
            <label class="form-label">Student ID</label>
            <input v-model="form.id" type="text" class="form-control form-control-sm" required />
          </div>
          <div class="mb-3">
            <label class="form-label">Major</label>
            <input v-model="form.major" type="text" class="form-control form-control-sm" required />
          </div>
          <div class="mb-3">
            <label class="form-label">High School</label>
            <input v-model="form.school" type="text" class="form-control form-control-sm" required />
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
import { ref, watch } from 'vue'
const props = defineProps({ show: Boolean, student: { type: Object, required: true } })
const emit = defineEmits(['close', 'save'])
const form = ref({ ...props.student })
const preview = ref(props.student.photo || '')
watch(() => props.student, (val) => { form.value = { ...val }; preview.value = val.photo || '' })
const defaultAvatar = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='88' height='88' viewBox='0 0 88 88'><rect width='88' height='88' rx='44' fill='%23020c1e'/><circle cx='44' cy='32' r='16' fill='%231d4ed8' opacity='.7'/><ellipse cx='44' cy='76' rx='26' ry='18' fill='%231d4ed8' opacity='.5'/></svg>`
function onFile(e) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => { preview.value = ev.target.result; form.value.photo = ev.target.result }
  reader.readAsDataURL(file)
}
function handleSubmit() { emit('save', { ...form.value, photo: preview.value || '' }) }
</script>
