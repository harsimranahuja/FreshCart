import React from 'react'
import { ImCircleRight } from "react-icons/im";
function Main3Card(Props) {
  return (
    <>
    <div className="Main3Card">
        <img src={Props.Src}/>
        <div className="veiwbtn-main3">
            <a href="">{Props.Name} <ImCircleRight/></a>
        </div>
    </div>
    </>

  )
}

export default Main3Card