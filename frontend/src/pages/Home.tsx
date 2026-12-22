import {useState} from 'react'
import profileImage from '../assets/GameIcon.png';
import {useNavigate} from "react-router";

type ReportKind = "bug" | "feature";

type Priority = 'new' | 'urgent' | 'high' | 'medium' | 'low'

type Report = {
  id: string;
  text: string;
  kind?: ReportKind;
  priority: Priority;
};


function Home() {
    const navigate = useNavigate();

  const initialReports: Report[] = [
    { id: '1', text: 'Navigation link is broken', kind: 'bug', priority: 'urgent' },
    { id: '2', text: 'Add dark mode', kind: 'feature', priority: 'low' },
    {id: '3', text: 'Third report to array', kind: 'feature', priority: 'new'},
  ]

  const [reports, setReports] = useState<Report[]>(initialReports)
  const [newReportText, setNewReportText] = useState('')

  function addReport() {
  const text = newReportText.trim()
  if (text.length === 0) return

  const newReport: Report = {
    id: crypto.randomUUID(),
    text: text,    
    kind: 'bug',
    priority: 'new'
  }

  setReports([...reports, newReport])
  setNewReportText('')
}



  return(
    <main className="intro">
      <h1>Sheldon Deal </h1>
      <h2>Senior Capstone Production Platform Page Test </h2>
      <p>I am a computer science major. I am interested in video game design and going for 
        the game design minor. Outside of my major I like to act, sing, draw, and play board games.
      </p>

      <img 
      src = {profileImage}
      alt = "Profile"
      className = "profile-img"
      />
      <section className="report-board">
        <h2>Bugs & Feature Requests</h2>
          <input
          type="text"
          value={newReportText}
          onChange={(event) => setNewReportText(event.target.value)}
          placeholder="Describe a bug..."
          aria-label="New bug report"
        />

        <button type="button" onClick={addReport}>
          Add Bug
        </button>

        <ul>
          {reports.map((report) => (
            <li key={report.id}>
              {report.text} ({report.kind}, {report.priority})
            </li>
          ))}
        </ul>
        <button onClick={() => navigate("/Habits")}>Habits App</button>
        <button onClick={() => navigate("/Sudoku")}>Sudoku</button>


      </section>
      </main>
  
  )
}

export default Home
