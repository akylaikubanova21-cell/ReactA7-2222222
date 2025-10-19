import React, {useState,useEffect } from 'react'
import axios from 'axios'

const API ="https://dummyjson.com/products/categories"

function Get() {
	const[box, setBox] = useState([])

	async function getPost () {
		try {
      const res = await axios.get(API)
			
			console.log(res);
			setBox(data)
			
		} catch (error){
      console.log(error);
			
		}
	}
   useEffect(()=>{
       getPost()
	 },[])


	return (
		<div>
			Get
			{
				box.map((item)=>(
					<div key={item.id}>
						<h3>{item.}</h3>
					</div>
				))
			}
		</div>
	)
}

export default Get
