import React, { useReducer } from 'react'
import { MyContext } from './MyContext';

function calculate(state,action){
    switch(action.type){
        case '+':
            return state+=1;
        case '-':
            return state-=1;
        default:
            return state;
    }
}

function ContextProviderUseReducer({children}) {
    const [result,dispatch]=useReducer(calculate,0)
  return (
    <div>
      <MyContext.Provider value={{result,dispatch}}>
        {children}
      </MyContext.Provider>
    </div>
  )
}

export default ContextProviderUseReducer
