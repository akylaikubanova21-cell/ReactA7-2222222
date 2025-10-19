import React, {useState,useEffect } from 'react'

const API = "https://jsonplaceholder.typicode.com/users"

function About() {
	const [box, setBox] = useState([])
	const [taimer, setTaimer] = useState(0)

	async function getUser () {
		try{
       const res = await fetch (API)
       const data = await res.json()

			 console.log(data);
			 setBox(data)
			 
		} catch (error) {

		}
	}
	
	useEffect(() => {
		getUser()
	}, [])

	return (
		<div>
			About
			<h2>{taimer}</h2>
			<button onClick={()=> setTaimer(taimer + 1)}>+</button>
			{
				box.map((item) => (
					<div key={item.id}>
						<h1>{item.name}</h1>
						<p>{item.address.city}</p>
					</div>
				))
			}
		</div>
	) 
}

export default About
