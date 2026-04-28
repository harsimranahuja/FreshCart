import React from 'react'
import Card1 from './cards_Main2.jsx/card1'
import { ImCircleRight } from "react-icons/im";
import data from "../data.json"

function Main2() {

  return (
    <>
      <div className="main2">
        <div className="titleMain2">
          <div className="NewArrivalSec">
            <h3>New Arrival</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Repellat, blanditiis a. Provident, voluptates? Quae tempora quas error assumenda sit repellat.</p>
          </div>
          <div className="viewAllbtn">
            <a href="">View All <ImCircleRight /></a>
          </div>
        </div>
        <div className="cardsAll">
         {
          data.map((ite)=>(
            <Card1 Name={ite.Name} Src={ite.Src} Price={ite.Price}/>
          ))
         }
        </div>
      </div>
    </>
  )
}

export default Main2