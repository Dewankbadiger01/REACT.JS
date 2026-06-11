import React from 'react'

const App = () => {
  function inputchna() {
    console.log("input is clicked");
  }

  return (
    <div>
      <input onChange={function(elem){
        console.log(elem.target.value)
      }}
   type='text'placeholder='name'/>
    </div>
  );
};

export default App;