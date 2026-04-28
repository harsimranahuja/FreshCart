import React from 'react'
import { FaFontAwesome, FaRegArrowAltCircleRight } from "react-icons/fa";
import { FaRegArrowAltCircleLeft } from "react-icons/fa";

function Main4() {
    
    return (
        <>
            <div className="Main4">
                <div className="SubMain4">
                    <div className="Maintitle4">
                        <h2>Shop the room</h2>
                    </div>
                    <div className="Main3content">
                        <div className="leftimg">
                            <img src="./public/shop-room-1.jpg" alt="" />
                        </div>
                        <div className="rightimg">
                            <img src="./public/shop-room-1.jpg" alt="" />
                            <div className="rightText">
                                <div className="rightTitle"></div>
                                <div className="RightName"></div>
                                <div className="rightbtn"><FaRegArrowAltCircleLeft size={'40px'}/><FaRegArrowAltCircleRight size={'40px'}/></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Main4