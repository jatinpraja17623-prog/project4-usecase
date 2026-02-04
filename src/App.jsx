// import React from 'react'
// import { useState } from 'react'


// const App = () => {
// const [num, setNum] = useState('Jatin')
// const[username, setusername]=useState('Zoya')
// const[ary,setary] =useState([10,20,30])
// function changeNum(){
//  setNum(30)
//  setusername('Jatin Zoya')
//  setary([50,30,50])
// }
//   return (
//    <div>
//     <h1>Value id num is {num} <br />{ary}<br />Value od user is {username} </h1>
//     <button onClick={changeNum}>Click</button>
//    </div>
//   )
// }

// export default App

import React, { useState } from 'react'

const App = () => {


  const [num, setNum]=useState(0)
 function Increase(){
  setNum(num+1)
 }
 function decrease(){
  setNum(num-1)
 }
 function increasefive(){
  setNum(num+5)
 }
 function decreasefive(){
  setNum(num-5)
 }

  return (
    <div>
      <h2>On clicking the value will Increase and Decrease</h2>
    <div className='box'>
     
      <h1>{num}</h1>
      <div className='box2'>
        <button onClick={Increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
      </div>
      <div className="bottom">
        <button onClick={increasefive}>Increase 5</button>
        <button onClick={decreasefive}>Decrease 5</button>
      </div>
    </div>
    </div>
  )
}

export default App

