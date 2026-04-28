import Main1 from './Main1'
import Main2 from './Main2'
import TextSlider from './TextSlider'
import Bgimg from './Bgimg'
import Main3 from './Main3'
import Main4 from './Main4'
import Review from './Review'
import Main5 from './Main5'

function Main({ darkMode }) {

  return (
    <>
      <div className={`mainwrap ${darkMode ? "bg-black" : "bg-white"} ${darkMode ? "text-white" : "text-black"}`} id="mainwrap">
        <Main1 darkMode={darkMode}/>
        <Main2 />
        <TextSlider />
        <Bgimg />
        <Main3 />
        <Main4 />
        <Review />
        <Main5 />
      </div>
    </>
  )
}

export default Main