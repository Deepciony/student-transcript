<template>
  <div class="page-container">
    
    <div class="page-title">
      <div>
        <h4 class="mb-0">Student Profile</h4>
        <small class="text-muted">01418214 Practicum in Software Development</small>
      </div>
    </div>

    
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <template v-else>
      
      <Transition name="fade-up" appear>
        <StudentCard :student="student" @edit="openStudentModal" />
      </Transition>

      
      <Transition name="fade-up" appear style="--delay:.1s">
        <GpaStats :courses="courses" class="mt-4" />
      </Transition>

      <Transition name="toast-slide">
        <div v-if="toast" class="toast-msg" :class="toast.type">
          {{ toast.msg }}
          <div class="toast-bar" :class="toast.type"></div>
        </div>
      </Transition>


      
      <div class="confetti-container" aria-hidden="true">
        <span v-for="n in confettiPieces" :key="n" class="confetti-piece"
          :style="confettiStyle(n)"></span>
      </div>

      
      <Transition name="fade-up" appear style="--delay:.2s">
        <div class="card mt-4">
          <div class="card-body">
            <CourseTable
              :courses="courses"
              @add="handleAddCourse"
              @edit="handleEditCourse"
              @delete="handleDeleteCourse"
            />
          </div>
        </div>
      </Transition>
    </template>

    
    <StudentEditModal
      :show="showStudentModal"
      :student="student"
      @close="showStudentModal = false"
      @save="saveStudent"
    />
    <CourseModal
      :show="showCourseModal"
      :course="editingCourse"
      @close="closeCourseModal"
      @save="saveCourse"
    />

    
    <div v-if="showDeleteConfirm" class="modal-backdrop-custom" @click.self="showDeleteConfirm = false">
      <div class="modal-box modal-xs-box">
        <div class="modal-header-custom">
          <h6 class="modal-title-custom">Confirm Delete</h6>
          <button class="btn-close-custom" @click="showDeleteConfirm = false">✕</button>
        </div>
        <div class="modal-body-custom">
          <p class="text-muted small mb-4">Are you sure you want to delete <strong>{{ deletingCourse?.name }}</strong>?</p>
          <div class="d-flex justify-content-end gap-2">
            <button class="btn btn-sm btn-light" @click="showDeleteConfirm = false">Cancel</button>
            <button class="btn btn-sm btn-danger" @click="confirmDelete">Delete</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import StudentCard from '../components/StudentCard.vue'
import StudentEditModal from '../components/StudentEditModal.vue'
import CourseTable from '../components/CourseTable.vue'
import CourseModal from '../components/CourseModal.vue'
import GpaStats from '../components/GpaStats.vue'
import { getStudent, updateStudent } from '../api/student.js'
import { getCourses, addCourse, updateCourse, deleteCourse } from '../api/courses.js'

const loading = ref(true)
const student = ref({ id: '', firstName: '', lastName: '', major: '', school: '', photo: '' })
const courses = ref([])
const showStudentModal = ref(false)
const showCourseModal = ref(false)
const showDeleteConfirm = ref(false)
const editingCourse = ref(null)
const deletingCourse = ref(null)
const toast = ref(null)
const confettiPieces = ref([])

onMounted(async () => {
  try {
    const [s, c] = await Promise.all([getStudent(), getCourses()])
    student.value = s.data
    courses.value = c.data
  } catch {
    showToast('Cannot connect to json-server', 'error')
  } finally {
    loading.value = false
  }
})


function showToast(msg, type = 'success') {
  toast.value = { msg, type }
  setTimeout(() => (toast.value = null), 3000)
}


const confettiColors = ['#3b82f6','#38bdf8','#60a5fa','#93c5fd','#34d399','#fcd34d']
function confettiStyle(n) {
  const col = confettiColors[n % confettiColors.length]
  const left = (n * 37 + 11) % 100
  const delay = ((n * 13) % 10) * 0.1
  const dur = 0.7 + ((n * 7) % 6) * 0.1
  return { background: col, left: left + '%', animationDelay: delay + 's', animationDuration: dur + 's' }
}
function fireConfetti() {
  confettiPieces.value = Array.from({ length: 30 }, (_, i) => i + 1)
  setTimeout(() => (confettiPieces.value = []), 1500)
}


function openStudentModal() { showStudentModal.value = true }
async function saveStudent(data) {
  try {
    await updateStudent(data)
    student.value = data
    showStudentModal.value = false
    fireConfetti()
    showToast('Student profile saved ✓')
  } catch {
    showToast('Error saving data', 'error')
  }
}


function handleAddCourse() { editingCourse.value = null; showCourseModal.value = true }
function handleEditCourse(c) { editingCourse.value = { ...c }; showCourseModal.value = true }
function handleDeleteCourse(c) { deletingCourse.value = c; showDeleteConfirm.value = true }
function closeCourseModal() { showCourseModal.value = false; editingCourse.value = null }

async function saveCourse(data) {
  try {
    if (data.id) {
      const res = await updateCourse(data.id, data)
      const idx = courses.value.findIndex(c => c.id === data.id)
      if (idx !== -1) courses.value[idx] = res.data
    } else {
      const res = await addCourse(data)
      courses.value.push(res.data)
    }
    closeCourseModal()
    fireConfetti()
    showToast('Course saved ✓')
  } catch {
    showToast('Error saving course', 'error')
  }
}

async function confirmDelete() {
  try {
    await deleteCourse(deletingCourse.value.id)
    courses.value = courses.value.filter(c => c.id !== deletingCourse.value.id)
    showDeleteConfirm.value = false
    showToast('Course deleted')
  } catch {
    showToast('Error deleting course', 'error')
  }
}
</script>
