import {useEffect, useState } from 'react'
import './App.css'

function App() {
  const[data,setData]=useState([])
  
  useEffect(()=> {
    fetch("http://localhost:3000/app")
     .then(res=>res.json())
        .then(data=>setData([...data]))
  })
  function deleteitm(id){
      fetch(`http://localhost:3000/app1/${id}`,{
        method:"DELETE" })
}
  return (   
  <div>
    {
    data.map(i=>{
  return <p>{i.title}<button onClick={()=>deleteitm(i.id)}>delete</button></p>
})
}
  </div>
  )
}
 
export default App
