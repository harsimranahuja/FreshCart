import React from 'react'
import Navbar from './components/Navbar'
import Main from './components/Main'
import Footer from './components/Footer'
import FixedBtn from './components/FixedBtn'
import Guest from './components/Guest'
import Admin from './components/Admin'
import User from './components/User'

const App = () => {

  let userName = prompt("Enter username")
  let user;

  if(userName == "Admin"){
    user = "Admin"
  } else if (userName == "User"){
    user = "User"
  } else{
    user = "Guest"
  }

  return (
    <>
    <Navbar />
    <Main />
    {/* {(user == "Admin") ? <Admin /> : (user=="User") ? <User /> : <Guest/>} */}
    <Footer />
    <FixedBtn/>
    </>
  )
}

export default App