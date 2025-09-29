import React, { Component } from 'react'
// import '../First/De.css';
import style from "../First/Mona.module.css";
export class ClassComponent extends Component {
    constructor(){
        super();
        this.state={
            count:0
        }
    }
    handleIncre=()=>{
        this.setState({count:this.state.count+1})
    }
  render() {
    return (
      <>
      <style>
        {`
          .container{
            background-color:chocolate;
            text-align:center;
            padding:50px;
          }
        `}
      </style>
      <div className={style.container}>
       <h1>{this.state.count}</h1>
       <button onClick={this.handleIncre}>Increment</button>
      </div>
      </>
    )
  }
}

export default ClassComponent
