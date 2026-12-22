<template>
  <div>
    
    <div class="section-header d-flex flex-wrap align-items-center justify-content-between gap-2">
      <span>Academic Records</span>
      <div class="d-flex align-items-center gap-2">
        <CustomSelect 
          v-model="filterYear" 
          :options="availableYears" 
          placeholder="All Years"
          width="130px"
        />
        <CustomSelect 
          v-model="filterSemester" 
          :options="semesters" 
          placeholder="All Semesters"
          width="145px"
        />
        <button class="btn btn-sm btn-primary text-nowrap" @click="$emit('add')">
          + Add Course
        </button>
      </div>
    </div>

    
    <div v-if="filteredCourses.length === 0" class="empty-state">
      <p class="mb-0">No courses match the criteria, or data is missing</p>
    </div>

    
    <div v-else class="table-responsive">
      <table class="table table-hover align-middle mb-0 course-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Course Name</th>
            <th class="text-center">Year/Sem</th>
            <th class="text-center">Credits</th>
            <th class="text-center">Grade</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <TransitionGroup name="course-list" tag="tbody">
          <tr v-for="course in filteredCourses" :key="course.id">
            <td class="code-cell">{{ course.code }}</td>
            <td>{{ course.name }}</td>
            <td class="text-center">{{ course.year ? `${course.year}/${course.semester}` : '-' }}</td>
            <td class="text-center">{{ course.credits }}</td>
            <td class="text-center">
              <span :class="gradeClass(course.grade)" class="grade-badge">{{ course.grade }}</span>
            </td>
            <td class="text-end">
              <button class="btn btn-xs btn-outline-secondary me-1" @click="$emit('edit', course)" title="Edit">✎</button>
              <button class="btn btn-xs btn-outline-danger" @click="$emit('delete', course)" title="Delete">✕</button>
            </td>
          </tr>
        </TransitionGroup>
        <tfoot>
          <tr class="total-row">
            <td colspan="3" class="text-end small">Total</td>
            <td class="text-center fw-semibold">{{ totalCredits }}</td>
            <td colspan="2"></td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CustomSelect from './CustomSelect.vue'

const props = defineProps({ courses: { type: Array, default: () => [] } })
defineEmits(['add', 'edit', 'delete'])

const filterYear = ref('')
const filterSemester = ref('')

const semesters = ['First', 'Second', 'Summer']

const availableYears = computed(() => {
  const years = props.courses.map(c => c.year).filter(y => y)
  return [...new Set(years)].sort((a, b) => b - a)
})

const filteredCourses = computed(() => {
  const filtered = props.courses.filter(course => {
    const matchYear = !filterYear.value || Number(course.year) === Number(filterYear.value)
    const matchSemester = !filterSemester.value || course.semester === filterSemester.value
    return matchYear && matchSemester
  })

  const semOrder = { 'First': 1, 'Second': 2, 'Summer': 3 }
  
  return filtered.sort((a, b) => {
    const yearA = Number(a.year) || 0
    const yearB = Number(b.year) || 0
    if (yearB !== yearA) return yearB - yearA

    const semA = semOrder[a.semester] || 99
    const semB = semOrder[b.semester] || 99
    return semA - semB
  })
})

const totalCredits = computed(() => filteredCourses.value.reduce((s, c) => s + Number(c.credits), 0))

function gradeClass(grade) {
  const g = grade?.toUpperCase()
  if (g === 'A') return 'grade-a'
  if (g === 'B+' || g === 'B') return 'grade-b'
  if (g === 'C+' || g === 'C') return 'grade-c'
  if (g === 'D+' || g === 'D') return 'grade-d'
  if (g === 'F') return 'grade-f'
  return 'grade-other'
}
</script>
