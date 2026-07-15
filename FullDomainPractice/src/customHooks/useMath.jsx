import { useState } from "react";

function useMath(initialState=0){
    const [num,setNum]=useState(initialState);
    const inc=()=>{
        setNum(prev=>prev+1);
    }
    const dec=()=>{
        setNum(prev=>prev-1);
    }
    const reset=()=>{
        setNum(initialState);
    }
    const squre=()=>{
        setNum(prev=>prev*prev)
    }
    return {num,inc,dec,reset,squre}
}

export default useMath