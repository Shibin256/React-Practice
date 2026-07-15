import React from 'react'

const Child =React.memo( ({onCliked}) => {
    console.log('Child Redered')
  return (
    <div>
        <button onClick={onCliked}>click</button>
    </div>
  )
})

export default Child
