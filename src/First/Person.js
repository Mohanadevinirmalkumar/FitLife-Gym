import React from 'react'
import CounterContext from './CounterContext'
import {useContext} from 'react'

const Person =() => {
  const {Personname}=useContext(CounterContext);
  return (
    <div>
      <h2>{Personname}</h2>
    </div>
  )
}

export default Person
