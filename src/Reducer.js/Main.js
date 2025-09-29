import React from 'react'
import store from './Store'
import UI from './UI'
import { Provider } from 'react-redux'

const Main = () => {
  return (
    <Provider store={store}>
    <UI/>
    </Provider>
  )
}

export default Main