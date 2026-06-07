import React from 'react'
import { Bookmark } from "lucide-react";

const Card = (props) => {
    console.log(props.job);
  return (
    <div>
        <div className="card">
      
              {/* TOP */}
              <div className="top">
                <div className="company">
                  <img
                    src={props.job.brandLogo}
                    alt="company"
                  />
                  <div>
                    <h4>{props.job.companyName}</h4>
                    <p>{props.job.datePosted}</p>
                  </div>
                </div>
      
                <button className="save-btn">
                  <Bookmark size={18} />
                </button>
              </div>
      
              {/* TITLE */}
              <div className="center">
                <h2>{props.job.post}</h2>
      
                <div className="tags">
                  <span className="tag">{props.job.tag}</span>
                  <span className="tag">{props.job.tag2}</span>
                  <span className="tag">React</span>
                </div>
              </div>
      
              {/* FOOTER */}
              <div className="bottom">
                <div className="salary">
                  <h3>{props.job.pay}</h3>
                  <p>{props.job.location}</p>
                </div>
      
                <button className="apply-btn">Apply Now</button>
              </div>
            </div>
    </div>
  )
}

export default Card
