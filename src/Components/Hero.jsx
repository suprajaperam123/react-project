import React from 'react'
import swiggy from "../images/swiggy.jpeg"
import zomato from "../images/zomato.jpeg"
import logo from "../images/logo.jpeg"

const Hero = () => {
  return (
    <div className='hero'>
      <div className='left'>
        <span className='title'>TASTE THE BEST KFC CHICKEN</span>
        <p>
         KFC Corporation, doing business as KFC (an abbreviation of Kentucky Fried Chicken), 
         is an American multinational 
         fast food restaurant chain specializing in
         Southern fried chicken and chicken sandwiches. 
         Headquartered in Louisville, Kentucky, 
         it is the world's second-largest restaurant chain (as measured by sales) after McDonald's, with over 31,980 locations globally in 150 countries, 
         as of September 2025. The chain is a subsidiary of Yum! 
         Brands, a restaurant company that also owns 
         the Pizza Hut and Taco Bell chains.
        </p>
        <div className="btns">
          <button className='btn1'>ORDER NOW</button>
          <button className='btn2'>KFC CHICKEN</button>
        </div>
      
      <div className="social">
        <span className='social-1'>Also Available on</span>
        <div className="social-icons">
          <img src={swiggy} alt="" />
          <img src={zomato} alt="" />
        </div>
      </div>
    </div>

      <div className='right'>
        <img src={logo} alt="" />
      </div>
      
    </div>
  )
}

export default Hero




