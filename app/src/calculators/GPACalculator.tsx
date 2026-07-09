import { useState } from 'react'
import { GraduationCap, Plus, Trash2 } from 'lucide-react'
import type { Calculator as CalculatorType } from '@/types'

interface Props { calculator: CalculatorType }

interface Course {
  id: number
  name: string
  grade: string
  credits: string
}

const gradeMap: Record<string, number> = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'D-': 0.7,
  'F': 0.0,
}

export default function GPACalculator({ calculator }: Props) {
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: '', grade: '', credits: '' },
    { id: 2, name: '', grade: '', credits: '' },
    { id: 3, name: '', grade: '', credits: '' },
  ])

  const addCourse = () => {
    setCourses([...courses, { id: Date.now(), name: '', grade: '', credits: '' }])
  }

  const removeCourse = (id: number) => {
    setCourses(courses.filter((c) => c.id !== id))
  }

  const updateCourse = (id: number, field: keyof Course, value: string) => {
    setCourses(courses.map((c) => (c.id === id ? { ...c, [field]: value } : c)))
  }

  const calculateGPA = () => {
    let totalPoints = 0
    let totalCredits = 0

    for (const course of courses) {
      const credits = parseFloat(course.credits)
      const gpa = gradeMap[course.grade.toUpperCase()]
      if (credits && gpa !== undefined) {
        totalPoints += credits * gpa
        totalCredits += credits
      }
    }

    if (totalCredits === 0) return null
    return { gpa: totalPoints / totalCredits, totalCredits, totalPoints }
  }

  const result = calculateGPA()

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] border border-[#1a1a1a] rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-lg bg-[#1a1a1a] border border-[#222]">
            <GraduationCap className="w-5 h-5 text-[#4f46e5]" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-[#f0f0f0]">{calculator.name}</h2>
            <p className="text-xs text-[#888888]">{calculator.formula}</p>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="grid grid-cols-12 gap-2 text-xs text-[#888888] px-2">
            <div className="col-span-4">Course</div>
            <div className="col-span-3">Grade</div>
            <div className="col-span-3">Credits</div>
            <div className="col-span-2"></div>
          </div>
          {courses.map((course) => (
            <div key={course.id} className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-4">
                <input type="text" value={course.name} onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                  placeholder="Course name"
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-sm text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
              </div>
              <div className="col-span-3">
                <select value={course.grade} onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-sm text-[#f0f0f0] focus:border-[#4f46e5] focus:outline-none">
                  <option value="">Grade</option>
                  {Object.keys(gradeMap).map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div className="col-span-3">
                <input type="number" value={course.credits} onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                  placeholder="3"
                  className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#222] rounded-lg text-sm text-[#f0f0f0] placeholder:text-[#666] focus:border-[#4f46e5] focus:outline-none" />
              </div>
              <div className="col-span-2 flex justify-end">
                <button onClick={() => removeCourse(course.id)}
                  className="p-2 text-[#666] hover:text-red-400 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button onClick={addCourse}
          className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] text-[#888888] text-sm rounded-lg border border-[#222] hover:border-[#444444] hover:text-[#f0f0f0] transition-colors mb-6">
          <Plus className="w-4 h-4" /> Add Course
        </button>

        {result && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">GPA</p>
              <p className="text-3xl font-light text-[#4f46e5]">{result.gpa.toFixed(2)}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Total Credits</p>
              <p className="text-xl font-light text-[#f0f0f0]">{result.totalCredits}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#222] rounded-xl p-4 text-center">
              <p className="text-xs text-[#888888]">Grade Points</p>
              <p className="text-xl font-light text-[#f0f0f0]">{result.totalPoints.toFixed(2)}</p>
            </div>
          </div>
        )}

        {/* Grade Scale */}
        <div className="mt-6">
          <h3 className="text-sm font-medium text-[#888888] mb-3">Grade Scale</h3>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {Object.entries(gradeMap).map(([grade, points]) => (
              <div key={grade} className="bg-[#1a1a1a] border border-[#222] rounded-lg p-2 text-center">
                <p className="text-sm font-medium text-[#f0f0f0]">{grade}</p>
                <p className="text-xs text-[#888888]">{points.toFixed(1)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
