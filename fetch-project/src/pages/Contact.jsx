import React, {useState,useEffect } from 'react'

const API = "https://dummyjson.com/recipes"


function Contact() {
	const [product, setProduct] = useState([])
	

	async function getProduct () {
		try{
       const res = await fetch (API)
       const data = await res.json()
			 
			 setProduct(data.recipes)

			 console.log(data);
			 
		} catch (error) {
			console.log(error);
			

		}
	}

	useEffect(() => {
			getProduct()
		}, [])

	return (
		<div>
			Contact
			<div>
				{
				product.map((item) =>(
					<div  key={item.id}>
						<img src="{item.image}" alt="" />
						<h3>{item.name}</h3>
					</div>
				))}
			</div>
		</div>
	)
}

export default Contact
