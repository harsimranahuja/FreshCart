import React from 'react'
import { CiCircleChevLeft } from "react-icons/ci";
import { CiCircleChevRight } from "react-icons/ci";
import { GoDot } from "react-icons/go";

function Review() {
  return (
    <>
        <div className="ReviewCont">
            <div className="ReviewBox">
                <div className="TextReview">
                <h3>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</h3>
                <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. </h3>
                <h3>Lorem ipsum dolor sit amet consectetur.</h3>
                </div><br />
                <img src="./public/avatar-14.jpg" alt="" />
                <p>Mette Hey</p>
                <div className="slideBtns">
                    <CiCircleChevLeft size={'40px'}/> <GoDot/> <GoDot/> <GoDot/> <CiCircleChevRight size={'40px'}/>
                </div>
            </div>
        </div>
    </>
  )
}

export default Review