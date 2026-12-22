<template>
  <div class="card student-card">
    <div class="card-body d-flex align-items-center gap-4">
      
      <div class="avatar-wrap">
        <img :src="avatarSrc" alt="Student Photo" class="avatar-img" />
      </div>

      
      <div class="flex-grow-1">
        <h5 class="student-name">{{ student.firstName }} {{ student.lastName }}</h5>
        <div class="info-row">
          <span class="label">Student ID</span>
          <span class="value">{{ student.id }}</span>
        </div>
        <div class="info-row">
          <span class="label">Major</span>
          <span class="value">{{ student.major }}</span>
        </div>
        <div class="info-row">
          <span class="label">High School</span>
          <span class="value">{{ student.school }}</span>
        </div>
      </div>

      
      <button class="btn btn-outline-primary btn-sm edit-btn" @click="$emit('edit')">
        Edit Profile
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ student: { type: Object, required: true } })
defineEmits(['edit'])
const avatarSrc = computed(() => {
  if (props.student.photo) return props.student.photo
  return `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='88' height='88' viewBox='0 0 88 88'><rect width='88' height='88' rx='44' fill='%23020c1e'/><circle cx='44' cy='32' r='16' fill='%231d4ed8' opacity='.7'/><ellipse cx='44' cy='76' rx='26' ry='18' fill='%231d4ed8' opacity='.5'/></svg>`
})
</script>
