import { defineStore } from 'pinia'
import type { Student } from '~/types'

export const useStudentsStore = defineStore('students', {
  state: () => ({
    students: [] as any[], // any para incluir avgMetrics, totalSessions, lastSession
    loading: false,
  }),
  getters: {
    byGrade: (state) => (grade: string) => state.students.filter((s: any) => s.grade === grade),
    grades: (state): string[] => [...new Set(state.students.map((s: any) => s.grade as string))],
  },
  actions: {
    async fetchAll(token: string) {
      this.loading = true
      try {
        this.students = await $fetch('/api/students', {
          headers: { authorization: `Bearer ${token}` }
        }) as any[]
      } finally {
        this.loading = false
      }
    },
    async create(student: Partial<Student>, token: string) {
      const created = await $fetch('/api/students', {
        method: 'POST',
        body: student,
        headers: { authorization: `Bearer ${token}` }
      })
      this.students.push(created)
      return created
    }
  }
})
