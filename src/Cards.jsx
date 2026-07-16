import Cards from "./Cards.css"
import amazon from "./assets/amazon.png"

import React from 'react'

const Cards = () => {
  return (
    <>
    <div>
        <div className="top">
            <img className="amzon" src={amazon} alt="amazon"></img>
            <p>save</p>
            <h3>Amazon<span>3 days ago</span></h3>
        </div>
        <div className="middle">
            <p>Senior UI/UX designer</p>
            <button>part time</button>
            <button>senior level</button>
        </div>
    </div>
    <div className="bottom">
        <h4>$120/hr</h4>
        <p>Mumbai, India</p>
        <button>Apply now</button>
    </div>

    </>
  )
}

export default Cards