import React  from "react";
import { useState,useEffect } from "react";

function Products() {
    const [product, setProducts] =useState([]);
    useEffect(()=>{
        fetch(`http://localhost:3000/products?q=${search}`)
        .then(res=>res.json())
    .then(data=>setProducts([...data]))
    },[])

    function handleSearch(){
           
        fetch(`http://localhost:3000/products?q=${search}`)
        .then(res=>res.json())
        .then(data=>setProducts([...data]))
    }
    
    return(
        <div>
            <input type="text" placeholder="serach..." onChange={(e)=>{setSearch(e.target.value)}}></input>
        <button onClick={()=>handleSearch()}>Search</button>
        <ul>
        {
            product.map((i)=>{
                return(<li>{i.title}</li>)
            })
        }
        </ul>
        </div>
    )
}
export default Products