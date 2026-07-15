import React from 'react'

const BuggyComponent = () => {
    throw Error('somthing happend here')
  return (
    <div>
      <h1>hi iam buggy</h1>
    </div>
  )
}

export default BuggyComponent
