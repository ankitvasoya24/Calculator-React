
import './App.css';
import { useState } from 'react';

function App() {

  const [input,Setinput] = useState('');

  var handleClick = (value) => { Setinput((prev)=> prev+value )}

  const handleclear= () => Setinput(" ");
  const handleDel = () => Setinput((prev)=> prev.slice(0,-1));
  const handleEqualto = () => {
    let text = input;
    let result = 0;
    let num = '';
    let op = '+';

    for(let i=0;i<=text.length;i++)
    {
      let ch = text[i];
      if((ch>='0' && ch <= '9') || ch === '.'){
        num+=ch;
      }else{
        if(num !== '')
        {
          const n = parseFloat(num);
          if(op === '+')result += n;
          else if(op === '-') result -= n;
          else if(op === '*') result *= n;
          else if(op === '/') result /= n;
          else if(op === '%') result %= n;
          num = '';
        }
        op = ch;
      }
    }
    Setinput(result.toString());
  }


  return (

   <div style={{width:"300px",margin:"60px auto",textAlign:"center"}}>
      <h2 style={{color:'#5d5555ff'}}>Calculator</h2>

      <div style={{border:'1px solid black', padding:'30px 0px',borderRadius:'3px'}}>
      <input type='text' value={input} readOnly style={{width:"80%",marginBottom:"20px",fontSize:"25px",textAlign:"right",padding:'12px 7px'}}/>

      <div className='corner'>
        <button className='btn' onClick={handleclear}>AC</button>
        <button className='btn' onClick={handleDel}>DEL</button>
        <button className='btn' onClick={()=> handleClick('%')}>%</button> 
        <button className='btn' onClick={()=> handleClick('/')}>/</button> 
     
        <button className='btn' onClick={()=> handleClick('7')}>7</button>
        <button className='btn' onClick={()=> handleClick('8')}>8</button> 
        <button className='btn' onClick={()=> handleClick('9')}>9</button> 
        <button className='btn' onClick={()=> handleClick('*')}>*</button>  
        <button className='btn' onClick={()=> handleClick('4')}>4</button> 
        <button className='btn' onClick={()=> handleClick('5')}>5</button>
        <button className='btn' onClick={()=> handleClick('6')}>6</button> 
        <button className='btn' onClick={()=> handleClick('-')}>-</button>  
        <button className='btn' onClick={()=> handleClick('1')}>1</button> 
        <button className='btn' onClick={()=> handleClick('2')}>2</button>
        <button className='btn' onClick={()=> handleClick('3')}>3</button> 
        <button className='btn' onClick={()=> handleClick('+')}>+</button>  
        <button className='btn' onClick={()=> handleClick('0')}>0</button> 
        <button className='btn' onClick={()=> handleClick('.')}>.</button>
        <button className='btn' onClick={()=> handleClick('00')}>00</button>

        <button className='btn' onClick={()=> handleEqualto('=')}>=</button> 

        </div>
       
        
      </div>   
   </div>
  );
}

export default App;
