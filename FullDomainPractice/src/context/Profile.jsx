import React, { useContext } from 'react'
import { MyContext } from './MyContext'

const Profile = () => {
    const {userStatus,toggle,setToggle}=useContext(MyContext)
    const handleToggle=()=>{
        setToggle(!toggle)
    }
  return (
    <div>
        <h1>userStatus:{userStatus}</h1>
        <h2>toggle:{toggle?'hey':'bye'}</h2>
        <button onClick={handleToggle}>click</button>
    </div>
  )
}

export default Profile
