import './App.css'

function App() {
  let studentName: string = "Nile Yhujhi D. Bayong";
  let course: string = "BSIT";
  let isEnrolled: boolean = true;
  const subjects: string[] = ["Web Development", "Data Structures", "Networking"];


  return (
    <>
      <h1>{studentName}</h1>
      <p>{course}</p>
      <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </>
  )
}

export default App
