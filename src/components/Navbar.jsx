import React from 'react'
import img from "../assets/search.png"
import { FaAngleDown } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { MdOutlineShoppingCart } from "react-icons/md";
const Navbar = ({darkMode}) => {
  return (
    <>
    <div id='navbar1' className={` ${darkMode ? "bg-black" : "bg-white"} ${darkMode ? "text-white" : "text-black"}`}>
        <div className="logo">
            <img src="../public/logo.svg" alt="" />
            </div>
        <div className="nav1">
            <ul>
                <li><a href="">Shop<FaAngleDown /></a></li>
                <li><a href="">Pages<FaAngleDown /></a></li>
                <li><a href="">Account<FaAngleDown /></a></li>
                <li><a href="">Mega Menu<FaAngleDown /></a></li>
                <li><a href="">Docs<FaAngleDown /></a></li>

            </ul>
        </div>
        <div className="searchbar">
            <div className="countries">
            <img src = "../public/country.png"/>
            <p>GBP £</p>
            </div>
            <img src={img} alt="" />
            <CgProfile size={"20px"}/>
            <MdOutlineShoppingCart size={"20px"}/>
        </div>
    </div>
    </>
  )
}

export default Navbar