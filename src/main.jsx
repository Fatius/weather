import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import About from './About.jsx'
import Myself from './Myself.jsx'
import Projects from './Projects.jsx'
import Inform from './Inform.jsx'
import Contacts from './Contacts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <About/>
    <Myself/>
    <Projects/>
    <Contacts/>
    <Inform/>
  </StrictMode>,
)
