import { useMemo, useState, useEffect } from 'react'
import './App.css'
import students from './data/students'
import StudentList from './components/StudentList'
import Pagination from './components/Pagination'

function App() {
  // pagination settings
  const pageSize = 10
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = useMemo(() => Math.ceil(students.length / pageSize), [students.length, pageSize])

  const startIndex = (currentPage - 1) * pageSize
  const currentStudents = students.slice(startIndex, startIndex + pageSize)

  // Handlers to move between pages. Note we clamp to page 1..totalPages.
  function handlePrev() { setCurrentPage((p) => Math.max(1, p - 1)); }
  function handleNext() { setCurrentPage((p) => Math.min(totalPages, p + 1)); }
  function handlePage(page) { setCurrentPage(Math.max(1, Math.min(totalPages, page))); }

  // Ensure the current page is always in bounds if the data changes.
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages)
  }, [currentPage, totalPages])

  return (
    <div className="app">
      <header>
        <h1>Student Records</h1>
        <p>Showing 10 students per page (maintains current page state). Total: {students.length} students.</p>
      </header>

      <main>
        <StudentList students={currentStudents} />
        <Pagination currentPage={currentPage} totalPages={totalPages} onPrev={handlePrev} onNext={handleNext} onPage={handlePage} />
      </main>
    </div>
  )
}

export default App
