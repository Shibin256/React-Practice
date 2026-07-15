import { useState } from "react"

function useToggle(){
    const [dark,setDark]=useState(false)
    const darkMode=()=>{
        console.log('hie')
        setDark(true)
    }
    const lightMode=()=>{
        console.log('bye')
        setDark(false)
    }
    return {dark,darkMode,lightMode}
}
export default useToggle