import { maincraftkImg } from "./assets/image"


const About = () => {
  return (
    <div className="main">
        <div className="section">
          <h1 className="section__name">Fatius is a web designer and front-end developer</h1>
          <p className="section__desc">He crafts responsive websites where technologies meet creativity</p>
          <button className="section__button">Text me</button>
    </div>
        <div className="me">
          <img src={maincraftkImg} alt="" className="me__img" />
        </div>
    </div>
    
  )
}

export default About