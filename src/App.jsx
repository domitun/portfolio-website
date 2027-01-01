import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar/NavBar'
import Footer from './components/Footer/Footer'
import { Route, Routes } from 'react-router'
import ProjectsPage from './pages/Projects/ProjectsPage'
import HomePage from './pages/HomePage'
import Project from './pages/Projects/ProjectPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <NavBar/>
      <Routes>
        <Route path='/' element={<HomePage/>}></Route>        
        <Route path="projects">
          <Route index element={<ProjectsPage/>} />
          <Route path=':projectId' element={<Project />}/>
        </Route>
      </Routes>
      <Footer/>
    </main>
  )
}

export default App
