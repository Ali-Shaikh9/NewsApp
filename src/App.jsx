import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import NewsFetch from './components/NewsFetch'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<NewsFetch category={"general"} />} />
        <Route path="/Health" element={<NewsFetch category={"health"} />} />
        <Route path="/Science" element={<NewsFetch category={"science"} />} />
        <Route path="/Sports" element={<NewsFetch category={"sports"} />} />
      </Routes>
    </>
  )
}

export default App
