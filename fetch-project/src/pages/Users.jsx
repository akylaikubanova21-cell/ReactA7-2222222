import React, {useState,useEffect } from 'react'

const API ="https://dummyjson.com/users"
 
function Users() {
	const [users, setUsers] = useState([])

	async function getUsers () {
		try{
       const res = await fetch (API)
       const data = await res.json()

			 setUsers(data.users)
			 console.log(data);

	} catch (error) {
		console.log(error);
		
	}
}

   useEffect(() => {
				getUsers()
			}, [])


	return (
		<div>
			Users
			{
			users.map((item)=>(
				<div key={item.id}>
          <h1>{item.firstName}</h1>
					<img src="{item.image}" alt="" />
				</div>
			))}
		</div>
	)
}

export default Users
