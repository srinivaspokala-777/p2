import React, { Component } from 'react';
import './App.css';
class App extends Component {
  constructor(){
    super();
    this.state={data:{
      name:"Srinivas",
      designation:"Developer",
      about:"I am a React Developer.Software architect and  minimalist coder.Exploring the intrest and performance and design patterns in React JS",
      status:[{label:"posts",value:"696"},
        {label:"followers",value:"77.7k"},
        {label:"following",value:"100"}]
    }}
  }
  render() {
    const{data}=this.state;
    const BASEURL=import.meta.env.BASE_URL;
    return (
      <div className='app'>
        <div className='profile'>
          <img src={BASEURL + "user.png"} alt=''/>
        <div className='info'>
          <legend className='name'>{data.name}</legend>
          <legend className='designation'>{data.designation}</legend>
          <legend className='about'>{data.about}</legend>
          <button className='follow'>Follow</button>
          <button className='message'>Message</button>
        </div>
      </div>
      <div className='status'>
        {data.status.map((data)=>(
          <div className='info'>
            <legend className='value'>{data.value}</legend>
            <legend className="label">{data.label.toUpperCase()}</legend>
            </div>
        ))}
        
      </div>
      </div>
    )
  }
}

export default App;
