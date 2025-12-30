import './App.css'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Homepage from './components/Homepage'
import Resume from './components/Resume'
import Aboutme from './components/Aboutme'
import Projects from './components/Projects'
function App() {
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage/>} />
        <Route path="/Resume" element={<Resume/>} />
        <Route path="/About" element={<Aboutme/>} />
        <Route path="/Protfolio" element={<Projects/>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
