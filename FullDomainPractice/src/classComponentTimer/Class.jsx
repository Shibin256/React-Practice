import { Component } from "react";

class Timer extends Component {
    constructor() {
        super()
        this.state = {
            seconds: 0
        }
    }
    componentDidMount() {
        this.timer = setInterval(() => {
            return this.setState({ seconds: this.state.seconds + 1 })           //this.setState cause if do this.state.seconds++ react couldnt now if state changed
        }, 1000)
    }
    componentDidUpdate(prevProps,prevState) {
        console.log('prevState:',prevState)
        console.log('update:',this.state.seconds)
    }
    componentWillUnmount(){
        clearInterval(this.timer)
    }
    render() {
      return (
        <div>
          <h1>Timer:{this.state.seconds}</h1>
        </div>
      )
    }
}

export default  Timer