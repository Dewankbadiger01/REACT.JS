import React, { useState } from 'react'

const App = () => {
   const [nums,setNum]=useState({user:"Ruchita",Age:20})
   const btnclick=()=>{

setNum(prev=>({...prev,Age:95}))
}
  return (
    <div>
      <h1>{nums.user},{nums.Age}</h1>
      <button onClick={btnclick}>click me??</button>
    </div>
  )
}

export default App
