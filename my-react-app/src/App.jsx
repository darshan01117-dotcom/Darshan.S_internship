import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Tasks from './pages/Tasks.jsx'
import Students from './pages/Students.jsx'
import AiAssistant from './pages/AiAssistant.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="students" element={<Students />} />
          <Route path="ai" element={<AiAssistant />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
