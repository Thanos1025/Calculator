import './Calculator.css'
import { useState, useRef, useEffect, use } from 'react';
import { Box } from './Box/Box.jsx';
// import {Button} from './components/Button/Button.jsx'

export const Calculator = () => {
  const [result, setResult] = useState(0);
  const [currentVar, setCurrentVar] = useState("0");
  const buttonRef = useRef(null);
  const numbers = [0,1,2,3,4,5,6,7,8,9];

  useEffect(()=>{
    if(result != 0){
      buttonRef.current.style.backgroundColor = 'green';
    }else{
      buttonRef.current.style.backgroundColor = 'red';
    }
  }, [result]);


  return (
    <div>
      <h1>Current Variable: {currentVar}</h1>
      <h1>Result: {result}</h1>
      <Box>
        {numbers.map((num)=><button key ={num} onClick={()=>setCurrentVar(currentVar=="0"?""+num:currentVar+num)}>{num}</button>)}
        <button onClick={()=>{setResult(result+parseInt(currentVar)); setCurrentVar("0")}}>+</button>
        <button onClick={()=>{setResult(result-parseInt(currentVar)); setCurrentVar("0")}}>-</button>
        <button onClick={()=>{setResult(result*parseInt(currentVar)); setCurrentVar("0")}}>*</button>
        <button onClick={()=>{setResult(result/parseInt(currentVar)); setCurrentVar("0")}}>%</button>
        <button ref={buttonRef} className='reset' onClick={()=>{setResult(0); setCurrentVar("0")}}>Reset</button>
      </Box>
      
    </div>
  )
}
