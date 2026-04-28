import React, { useContext, useState } from 'react'
import { FaArrowUp } from "react-icons/fa";
import { Context1 } from './Context/Context1';

function FixedBtn() {

  const { darkMode, setDarkMode } = useContext(Context1)
  return (

    <button className='fixed-btn1 ' style={{ backgroundColor: darkMode ? "black" : "white", color: darkMode ? "white" : "black" }} onClick={() => { console.log(darkMode), setDarkMode(!darkMode) }}
 > <FaArrowUp /></button >
  )
} 

export default FixedBtn