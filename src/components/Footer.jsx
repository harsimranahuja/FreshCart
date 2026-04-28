import React from 'react'

const Footer = ({ darkMode }) => {
  console.log("from footer ", darkMode)
  return (
    <div className={`footer1 ${darkMode ? "bg-black" : "bg-white"} ${darkMode ? "text-white" : "text-black"}`}>
      <h1 className={`custom-bg ${darkMode ? "bg-black" : "bg-beige"} ${darkMode ? "text-white" : "text-black"}`}>hhlo</h1>
    </div>
  )
}



export default Footer