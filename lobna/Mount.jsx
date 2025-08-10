import { useState } from "react";

export default function Count(){

    const [inputs,setinputs]=useState(0)
    const[outputs,setoutputs]=useState(0)
   const [count, setCount] = useState(0);

const Handinput=(e)=>{ 
const value=parseFloat(e.target.value)
setinputs(value)

}
const Handoutput=(e)=>{ 
const value=parseFloat(e.target.value)
setoutputs(value)

}

    return (
<form >
    <label htmlFor="" >give amount</label>
    <input value={inputs} onChange={Handinput} type="text" />
   <button type="button" onClick={() => setCount((prev) => prev + inputs)}>إضافة</button>
<p>{inputs} </p>
   <hr />
    <label htmlFor="">take amount</label>
    <input value={outputs} onChange={Handoutput}  type="text" />
    <button type="button" onClick={() => setCount((prev) => prev - outputs)}>سحب</button>
  <p>{outputs}</p>
  <h1>{count} </h1>
</form>

)
}