import React from 'react'

const Card = (props) => {
    console.log(props.company)
  return (
    <div className="card">
        <div className="top">
          <img src={props.BrandLogo} alt="" />
          <button>Save<i class="fa-regular fa-bookmark"></i></button>
        </div>
        <div className="middle">
          <h3>{props.company}<span>{props.dateposted}</span></h3>
          <h2>{props.post}</h2>
          <div className='maindiv'>
            <div className='firstdiv'><h4>{props.tag1}</h4></div>
            <div className='secdiv'><h4>{props.tag2}</h4></div>
          </div>
        </div>
        <div className="bottom">
            <div>
              <h3>{props.rate}</h3>
              <p>{props.location}</p>
            </div>
            <button>Apply Now</button>
        </div>
      </div>
  )
}

export default Card
