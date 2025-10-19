import React, {useState, useEffect} from 'react'

const API = "https://jsonplaceholder.typicode.com/posts"
function Home() {
	async function getPost(){
		try {
			const res = await fetch(API)
			const data = await res.json()

			console.log(data);
			
		} catch (error) {
			
		}
	}
	 getPost()
	return (
		<div>
			Home
		</div>
	)
}

export default Home
