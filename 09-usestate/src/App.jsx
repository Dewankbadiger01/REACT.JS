import React, { useState } from 'react';

const App = () => {
  const [num, setNum] = useState(2);

  function increaing() {
    setNum(num + 1);
  }
  function decrasing() {
    setNum(num - 1);
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaing}>increase</button>
      <button onClick={decrasing}>decrease</button>
    </div>
  );
};

export default App;