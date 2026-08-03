import React, { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Student from './passProps/Student'
import axios from 'axios'
import useMath from './customHooks/useMath'
import useToggle from './customHooks/useToggle'
import { MyContext } from './context/MyContext'
import Profile from './context/Profile'
import Child from './useCallbackChild/Child'
import ChildRef from './ForwardRefChild/ChildRef'
import { Route, Routes } from 'react-router-dom'
import Home from './ReactLazy/Home'
import BuggyComponent from './ErrorBoundary/BuggyComponent'
import ErrorBoundary from './ErrorBoundary/ErrorBoundary'
import Timer from './classComponentTimer/Class'

// //passing object as props in react
// function App() {
//   const users = [
//     { name: 'Shibin', age: 23, email: 'shibin@example.com' },
//     { name: 'Alex', age: 25, email: 'alex@example.com' },
//     { name: 'John', age: 21, email: 'john@example.com' }
//   ];
//   return (
//     <>
//       <Student obj={users}/>
//     </>
//   )
// }

// export default App



// //count application
// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     <h1>count:{count}</h1>
//     <button onClick={()=>setCount(count+1)}>inc</button>
//     <button onClick={()=>setCount(count-1)}>dec</button>
//     </>
//   )
// }

// export default App



// //useRef focus and form validation
// function App() {
//   const [user, setUser] = useState('')
//   let countRef = useRef(0)

//   const handleClick = (e) => {
//     e.preventDefault()
//     if (!user.trim()) {
//       alert('enter a valid user')
//       setUser('')
//       countRef.current.focus()
//     } else {
//       alert(`user is ${user}`)
//       setUser('')
//     }
//   }
//   useEffect(() => {
//       countRef.current.focus()
//   }, [])
//   return (<>
//     <form action="" onSubmit={handleClick}>
//       <input type="text" name="name" id="name" placeholder='please enter the name' ref={countRef} onChange={(e) => setUser(e.target.value)} />
//       <button type='submit'>submit</button>
//     </form>
//   </>)
// }
// export default App



// function App() {
//   const [count, setCount] = useState(1)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState(null)
//   const [user, setUser] = useState(null)

//   // //using axios...
//   // useEffect(()=>{
//   //   setLoading(true)
//   //   setError(null)
//   //   axios.get(`https://jsonplaceholder.typicode.com/users/${count}`)
//   //   .then((res)=>{
//   //     setUser(res.data)
//   //     setLoading(false)
//   //   })
//   //   .catch((err)=>{
//   //     console.log(err.message)
//   //     setError(err)
//   //     setLoading(false)
//   //     setUser(null)
//   //   })
//   // },[count])


//   //using fetch
//   useEffect(()=>{
//     setLoading(true)
//     setError(null)
//     fetch(`https://jsonplaceholder.typicode.com/users/${count}`)
//     .then((res)=>{
//       console.log(res)
//       return res.json()
//     })
//     .then((data)=>{      //just insert data inside user
//       setUser(data)
//       setLoading(false)
//     })
//     .catch((err)=>{
//       console.log(err.message)
//       setError(err)
//       setLoading(false)
//       setUser(null)
//     })
//   },[count])

//   return (
//     <>
//       <div>
//         <h2>count:{count}</h2>
//         <button onClick={() => setCount(prev => prev + 1)}>inc</button>
//         <button onClick={() => setCount(prev => prev - 1)}>dec</button>
//       </div>

//       <div>
//         {loading && <h1>loading...</h1>}
//         {error && <h1>{error.message}</h1>}
//         {user && <div>
//           <h1>{user.name}</h1>
//           <h1>{user.email}</h1>
//           <h1>{user.phone}</h1>
//         </div>}
//       </div>
//     </>


//   )
// }

// export default App



// //color changing using ref
// function App(){
//     const countRef=useRef('')
//     const handleClick=()=>{
//         if(countRef.current.style.color=='red'){
//             countRef.current.style.color=''
//         }else{
//             countRef.current.style.color='red'
//         }
//     }
//     return(
//         <>
//         <h1 onClick={handleClick} ref={countRef}>click me to change color</h1>
//         </>
//     )
// }

// export default App



// //timer using useEffect.
// function App(){
//     const [count,setCount]=useState(0)
//     const [start,setStart]=useState(false)
//     const handleReset=()=>{
//         setStart(false)
//         setCount(0)
//     }
//     useEffect(()=>{
//         let interval
//         if(start){
//             interval=setInterval(() => {
//                 setCount(prev=>prev+1)
//             }, 1000);
//         }
//         return ()=>clearInterval(interval)
//     },[start])
//     return(
//         <>
//             <h2>Timer:{count}</h2>
//             <button onClick={()=>setStart(true)}>start</button>
//             <button onClick={handleReset}>reset</button>
//             <button onClick={()=>setStart(false)}>stop</button>
//         </>
//     )
// }

// export default App



// //useMemo
// function App() {
//   const [number,setNumber]=useState(0)
//   const [dark,setDark]=useState(false)

//   const double=useMemo(()=>{
//     return Doubleit(number)
//   },[number])

//   const theme={
//     backgroundColor: dark ? 'black' : 'white',
//     color: dark ? 'white' : 'black'
//   }


//   return (
//     <>
//     <input type="text" placeholder='enter the number'  onChange={(e)=>setNumber(parseInt(e.target.value))} />
//     <button onClick={()=>setDark(!dark)}>change</button>
//     <h1 style={theme}>{double}</h1>
//     </>
//   )
// }

// export default App

// function Doubleit(num){
//   for(let i=0;i<1000000050;i++){}
//   return num*2
// }





// //useSearchParms
// import {useSearchParams} from 'react-router-dom'
// //make sure to wrapp the app component with Browser router
// function App() {
//     const [searchParams]=useSearchParams()           //the searchparams must be inside array

//     const num1=searchParams.get('num1');
//     const num2=searchParams.get('num2');
//     let result=Number(num1)+Number(num2);
//     return (
//         <>
//             <h2>{num1} + {num2} = {result}</h2>
//         </>
//     )
// }
// export default App






// //calculator
// function App() {
//     const [num1, setNum1] = useState('')
//     const [num2, setNum2] = useState('')
//     const [result, setResult] = useReducer(resultSetter, 0)
//     const handleClear = () => {
//         setNum1('')
//         setNum2('')
//         setResult({type:'clear',payload:{num1:num1,num2:num2}})
//     }
//     return (
//         <>
//             <h2>result:{result.toFixed(2)}</h2>
//             {/* in the input name is used to update state when form submitted (eg:- e.target.name) */}
//             {/* value react specifies current value inside it. */}
//             <input type="number" name='num1' value={num1} placeholder='enter the num1' onChange={(e) => setNum1(e.target.value)} />
//             <input type="number" name='num2' value={num2} placeholder='enter the num2' onChange={(e) => setNum2(e.target.value)} />
//             {/* <button onClick={() => setNum1('')}>clear</button> if add this line without value on the input react cant access or clear the num1 vlue */}
//             <button onClick={() => setResult({ type: '+', payload: { num1: num1, num2: num2 } })}>+</button>
//             <button onClick={() => setResult({ type: '-', payload: { num1: num1, num2: num2 } })}>-</button>
//             <button onClick={() => setResult({ type: '/', payload: { num1: num1, num2: num2 } })}>/</button>
//             <button onClick={() => setResult({ type: '*', payload: { num1: num1, num2: num2 } })}>*</button>
//             <button onClick={handleClear}>clear</button>
//         </>
//     )
// }
// export default App

// function resultSetter(state, action) {
//     const num1 = Number(action.payload.num1);
//     const num2 = Number(action.payload.num2);
//     switch (action.type) {
//         case '+':
//             return num1 + num2;
//             break;
//         case '-':
//             return num1 - num2;
//             break;
//         case '/':
//             return num1 / num2;
//             break;
//         case '*':
//             return num1 * num2;
//             break;
//         case 'clear':
//             return 0;
//             break;
//         default:
//             return state
//     }
// }






// //customHooks
// function App(){
//     const {num,inc,dec,reset,squre}=useMath(5)
//     const {dark,darkMode,lightMode}=useToggle()

//     const handleClick=()=>{
//         if(dark){
//             lightMode()
//         }else{
//             darkMode()
//         }

//     }
//     return(
//         <>
//         <h1 style={{backgroundColor:`${dark ? 'black' : 'white'}`}}>count:{num}</h1>
//         <button onClick={inc}>inc</button>
//         <button onClick={reset}>reset</button>
//         <button onClick={dec}>dec</button>
//         <button onClick={squre}>squre</button>
//         <button onClick={handleClick}>{dark?'light':'dark'}</button>
//         </>
//     )
// }
// export default App







// //useConstext
// function App(){
//     const userStatus='logged'
//     const [toggle,setToggle]=useState(false)
//     return(
//         <>
//         <MyContext.Provider value={{userStatus,toggle,setToggle}}>
//             <Profile />
//         </MyContext.Provider>
//         </>
//     )
// }

// export default App





//useCallback and react.memo
// function App(){
//     const[count,setCount]=useState(0)
//     const greet=useCallback(()=>{
//         console.log('hey shibin')
//     },[]);

//     return(
//         <>
//         <h2>count:{count}</h2>
//         <Child onCliked={greet}/>
//         <button onClick={()=>setCount(prev=>prev+1)}>inc</button>
//         </>
//     )
// }
// export default App




// //forwardref communication
// function App(){
//     const countRef=useRef(null)

//     return(
//         <>
//         <ChildRef ref={countRef} />
//         {/* <button onClick={()=>countRef.current.focus()}>focus</button> */}
//         <button onClick={()=>countRef.current.showMessage()}>show</button>
//         </>
//     )
// }
// export default App




// //React Lazy
// //lazy used to fast the 1st load of the webpage cause without lazy react download every component even though user see only the home page
// const LazyLoad=React.lazy(()=> import( './ReactLazy/About'))     //this is dynamic import return promise. why its needed:on normal import During build time, Vite/Webpack bundles About into the main JavaScript file. using this react say:"Don't download it now. Download it later."     
// function App(){
//     return(
//         <>
//         <Routes>        
//             <Route path='/' element={<Home/>}/>
//             <Route path='/about' element={<React.Suspense fallback='Loading....'><LazyLoad/></React.Suspense>}/>
//             {/* suspense is used to give a loading ui to the user we can also give loading page inside suspense to show fallback ui */}
//         </Routes>
//         </>
//     )
// }
// export default App






// //array of state
// function App() {
//     const [squre, setSqure] = useState(Array(9).fill(1))
//     const update = () => {
//         setSqure(prev=>prev.map((num,index)=>num*index))
//     }
//     return (
//         <>
//             <p>{squre[0]}</p>
//             <p>{squre[6]}</p>
//             <p>{squre[8]}</p>
//             <button onClick={update}>click</button>
//         </>
//     )
// }
// export default App






// //show deatils program with props passing
// const Panel = ({title,children}) => {       //in this title is explicit props react create an object and "children is Everything between the opening and closing tags is automatically placed into a prop called children"
//     const [active,setActive]=useState(false)
//   return (
//     <div>
//       <button onClick={()=>setActive(!active)}>{title}</button>
//       {active && <p>{children}</p>}
//     </div> 
//   )
// }


// const App = () => {
//   return (
//     <div>
//       <Panel title='about'>
//         Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tenetur expedita, voluptatibus et debitis vero cum doloremque nostrum! Accusamus quas iusto voluptates, recusandae voluptatem nulla, dolor perferendis, sunt deleniti ad quam voluptas in laudantium dignissimos vitae. Id, modi error. Ratione perspiciatis ullam laboriosam nulla tenetur at aspernatur animi, possimus minus tempora, sit earum voluptas libero consectetur eum ad cumque distinctio. Fugiat beatae illum sequi fuga harum sed commodi perspiciatis repudiandae cum natus ab provident consequuntur, sint soluta. Sed, velit delectus natus eius tempore iure quam non, facilis dolorem cupiditate cumque. Magni quibusdam voluptatum perferendis quis itaque accusantium quo maiores quam unde!
//       </Panel>
//       <Panel title='check'>
//         Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt magni fugit distinctio repellat ipsa officia, consequatur quasi accusamus omnis ea quam qui praesentium, recusandae tempore cumque, quisquam consequuntur et nemo.
//       </Panel>
//     </div>
//   )
// }

// export default App






// //useContext with useReducer
// const App = () => {
//     const {result,dispatch}=useContext(MyContext);
//   return (
//     <div>
//       <h1>result:{result}</h1>
//       <button onClick={()=>dispatch({type:'+'})}>inc</button>
//       <button onClick={()=>dispatch({type:'-'})}>dec</button>
//     </div>
//   )
// }

// export default App





// //Error Boundary
// function App() {
//     return (
//         <>
//             <ErrorBoundary>
//                 <BuggyComponent />
//             </ErrorBoundary>
//         </>
//     )
// }
// export default App





// //useLayoutEffect 
// function App() {
//     const boxRef = useRef()
//     useLayoutEffect(() => {          //"After the component is rendered and the DOM is created, but before the browser paints the screen, run this function."
//         const box = boxRef.current;
//         const {height}=box.getBoundingClientRect()           //It's a DOM method that returns the size and position of an element.
//         console.log('boc height:',height)
//         box.style.background='blue'
//     }, [])
//     return (
//         <div ref={boxRef}
//             style={{ width: '200px', height: '100px', background: 'coral' }}
//         >
//             box with useLayoutEffect
//         </div>
//     )
// }

// export default App



// //useLayoutEffect auto textArea adjust
// const App = () => {
//     const textRef = useRef()
//     useLayoutEffect(()=>{
//         textRef.current.style.height='0px';
//         textRef.current.style.height=
//         textRef.current.scrollHeight+'px';
//     })
//     return (
//         <div>
//             <textarea ref={textRef} defaultValue='This text area automatically adjust its height.'></textarea>
//         </div>
//     )
// }

// export default App






// //class component
// const App = () => {
//     const [show, setShow] = useState(true)

//     return (
//         <div>
//             <button onClick={()=>setShow(!show)}>{show ? 'hide' : 'show'}</button>
//             {show && <Timer />}
//         </div>
//     )
// }
// export default App




const App = () => {
    const [state, setState] = useState({ x: 0, y: 0 })
    const handleState = (e) => {
        setState({
            x: e.clientX,
            y: e.clientY,
        })
    }
    return (
        <div
            onMouseMove={handleState}
            style={{ width: '100vw', height: '100vh', position: 'relative' }}
        >
            <div
                style={{
                    width: '30px',
                    height: '30px',
                    background: 'red',
                    borderRadius: '50%',
                    position: 'absolute',
                    left: state.x,
                    top: state.y,
                    transform: 'translate(-50% -50%)',
                    pointerEvents: 'none'
                }}
            />
        </div>
    )
}

export default App
