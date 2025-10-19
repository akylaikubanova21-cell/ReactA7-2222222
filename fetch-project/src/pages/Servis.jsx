import React, {useState,useEffect } from 'react'
import axios from 'axios'

const API ="https://dummyjson.com/posts"

function Servis() {
	const[box, setBox] = useState([])

	async function getPost () {
		try {
      const res = await axios.get(API)
			
			console.log(res);
			setBox(res.data.posts)
			
		} catch (error){
      console.log(error);
			
		}
	}
   useEffect(()=>{
       getPost()
	 },[])


	return (
		<div className='servis'>
			Servis
			{
				box.map((item)=>(
					<div className={`post ${item.reactions.likes > 200 ? "green" : "red"}`} key={item.id}>
						{console.log(item)}						
						<h3>{item.title}</h3>
						<p>{item.body}</p>
					</div>
				))	
			}
		</div>
	)
}

export default Servis
