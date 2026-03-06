// import { useState } from 'react'
import './App.css'

function App() {
  
  return (
    <>
      <div id="topbar">
        <img src="/src/assets/logo.png" alt="Shop Easy Logo" style={{width: "100px", height: "100px", position: "absolute", top: "10px", left: "10px"}}/>
        <h3 style={{color: "white",fontSize: "1.5rem", margin: "0", padding: "0.5rem",top: 0,left: 0,right: 0}}>Shop Easy</h3>
        <ul style={{listStyle: "none", margin: "0", padding: "0rem", position: "absolute", top: "40px", left: 0, right: 0,display:'flex',alignItems:'center',justifyContent:'center'}}>
          <li style={{color: "white", margin: "2rem", padding: "0"}}><a href="/">Home</a></li>
          <li style={{color: "white", margin: "2rem", padding: "0"}}><a href="/products">Products</a></li>
          <li style={{color: "white", margin: "2rem", padding: "0"}}><a href="/about">About Us</a></li>
          <li style={{color: "white", margin: "2rem", padding: "0"}}><a href="/login">Login/SignUp</a></li>
        </ul>
      </div>
      <div id="searchbar">
          <input type="text" placeholder="Search for products..." style={{width:"90%", padding: "0.5rem", borderRadius: "5px", border: "2px solid #ccc",top: "130px", position: "absolute",left: "1px",right: "20px"}}/>
      </div>
      <button style={{position: "absolute", top: "130px", right: "20px", padding: "0.5rem 1rem", backgroundColor: "#0763a5", color: "white", border: "none", borderRadius: "5px"}}>Search</button>
      <div>
        <img src="/src/assets/hero-image.png" alt="Hero Image" style={{width: "100%", height: "400px", position: "absolute", top: "180px", left: 0}}/>
      </div>
    </>
  )
}

export default App
