//Error bound can only created in class component cause 
// Because React's error handling system was originally built around class lifecycle methods:
// static getDerivedStateFromError()
// componentDidCatch()
// There is no Hook that provides the same capability for creating an error boundary.
import React from "react"

class ErrorBoundary extends React.Component{    //create class component cause error boundary only work with class.
    constructor(props){
        super(props)        //initialize the React.component    "cause need to run the parent before using this keyword"
        this.state={        //without super key word we cant call this
            hasError:false
        }
    }
    static getDerivedStateFromError(error){     //special react lifecycle method that run only if child throw error "its static cause react only want to know "Given this error, what should the next state be?""
        return {hasError:true}
    }
    
    componentDidCatch(error,errorInfo){ 
        console.log(error,errorInfo)
    }

    render(){
        if(this.state.hasError){
            return <h1>!Error happend. Please try again</h1>
        }else{
            return this.props.children      //this.props.children cause we get the props as {children:<dashboard/>}
        }
    }
}   

export default ErrorBoundary