import React from 'react'
import type { Student } from '../redux/action/StudentType';
type StudentProp = {
    students: Student[],
}
export default function StudentList({students}: StudentProp) {
  return (
      <div className="student-list">
        {students.map((s) => (
          <div key={s.id} className="student-card">
            <div className="student-info">
              <h3>{s.name}</h3>
              <p>Age: {s.age} • Grade: {s.grade}</p>
            </div>
            <div className="student-actions">
              <button className="icon-btn">✏️</button>
              <button className="icon-btn">🗑️</button>
            </div>
          </div>
        ))}
      </div>
  )
}
