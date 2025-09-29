import React, { Component } from 'react'

export class Life extends Component {
  constructor(){
    super();

    this.state={
      value:0
    }
  }
  componentDidMount(){
    console.log("React Component Initialized");

  }componentDidUpdate(){
    console.log("State value updated");
  }
  componentWillUnmount(){
    console.log("")
  }
  render() {
    return (
      <div>
        <h1>{this.state.value}</h1>
        <button onClick={()=>this.setState({value:this.state.value})}>Increment</button>
      </div>
    )
  }
}

export default Life
