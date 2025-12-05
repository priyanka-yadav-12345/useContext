import { createContext, useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
 const UserContext = createContext();
function App() {
 
const userName ="abcd";
  return (
    <>
     <UserContext.Provider value={userName}>
      <Parent />
     </UserContext.Provider>
    </>
  )
}

function Parent(){
  
  return <Child/>
}
function Child(){
  return <GrandChild />

}
function GrandChild(){
  const user = useContext(UserContext);
  return <h3>My name is {user}</h3>
}

export default App
