import { useEffect, useState } from 'react'
import './App.css'
import {  DislikeImg, likeImg } from './assets/image'

function App() {
    const [color, setColor] = useState(true);
    useEffect(()=>{
      let localColor = localStorage.getItem('color');
      localColor = JSON.parse(localColor);
      setColor(localColor);
    }, [])
    useEffect(()=>{
      if (color) {
        document.body.classList.add('active')
      } else {
        document.body.classList.remove('active')        
      }
      localStorage.setItem('color', JSON.stringify(color))
    }, [color])

  return (
    <>
      <div  className="navbar">
        <div className="gith">
          <img onClick={()=>{setColor(!color)}} src={likeImg} alt="" className="like" />
        <a href="https://github.com/Fatius" className="navbar__git">
          <h2>GitHub</h2>
        </a>
        </div>
      
        <ul className="navbar__ul">
          <li className="navbar__li">
            <a href="" className='navbar__li'>Start</a>
          </li>
          <li className="navbar__li">
            <a href="#work" className='navbar__li'>My works</a>
          </li>
          <li className="navbar__li">
            <a href="#contact" className='navbar__li'>My contacts</a>
          </li>
          <li className="navbar__li">
            <a href="#me" className='navbar__li'>About me</a>
          </li>
        </ul>
      </div>
  
    </>
  )
}

export default App
