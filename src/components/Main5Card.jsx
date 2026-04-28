import React from 'react'
import { CiCalendarDate } from "react-icons/ci";
import { LiaComment } from "react-icons/lia";

function Main5Card() {
  return (
    <>
        <div className="M5-card">
            <img src="./public/blog-img-1.jpg" alt="" />
            <h2>TExt</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente alias eos magnam eum provident aperiam facere vitae reiciendis assumenda ipsum?</p>
            <div className="date">
                <p><CiCalendarDate/>Jun 29, 2025</p>
                <p><LiaComment/> Comment</p>
            </div>
        </div>
    </>
  )
}

export default Main5Card