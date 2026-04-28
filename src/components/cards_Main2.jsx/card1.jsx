import React from 'react'
import { AiFillStar } from "react-icons/ai";
import { FaRegHeart } from "react-icons/fa";
function card1(Props) {
  return (
    <div className="cardDetails">
      <img className='card0' src={Props.Src} alt="" />
      <div className="info">
        <div className="brand">
          <h3 className='font-[600]'>Brand</h3>
          <div className="subbrand">
            <p className='rateit'>4.3<AiFillStar color='#EAB308'/></p>
          <FaRegHeart/>
            </div>
        </div>
        <div className="nameOfItem">
          <h4>{Props.Name}</h4>
          <p>{Props.Price}</p>
        </div>
        <div className="colors">
          <p className='c1'></p>
          <p className='c2'></p>
          <p className='c3'></p>
        </div>
      </div>
    </div>
  )
}

export default card1