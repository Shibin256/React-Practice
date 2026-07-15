import React, { forwardRef, useImperativeHandle } from 'react'

// const ChildRef = forwardRef((props,ref)=>{
//     return <input type="text" ref={ref} placeholder='enter your name'/>
// })

//suppose we have some function that trigger parent like alert 
const ChildRef=forwardRef((props,ref)=>{                //normaly a function component revcieve props only but forward ref we can recieve ref too.
    const showMessage=()=>{
        alert('hey from child')
    }
    useImperativeHandle(ref,()=>({              //by using impertive handle we can only expose the things we wanted lik focus, clear, alert etc. so parent cant get the whole dom access.
        showMessage,
    }))
    return <h2>I am child</h2>
})

export default ChildRef;