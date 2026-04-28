import React from 'react'
import { ImCircleRight } from "react-icons/im";
import Main3Card from './Main3Card';
import collection from "../collection.json"

function Main3() {
  return (
    <div className="Main3">
      <div className="SubMain3">
        <div className="MainTitle">
            <h3>Explore the collections</h3>
            <a href="">View All <ImCircleRight /></a>
        </div>
        <div className="MainCard">
             {
          collection.map((ite)=>(
            <Main3Card Name={ite.Name} Src={ite.Src}/>
          ))
         }
        </div>

      </div>
    </div>
  )
}

export default Main3