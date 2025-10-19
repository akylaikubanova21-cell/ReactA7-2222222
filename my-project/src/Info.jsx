import React from 'react'

function info({name, age, image}) {
   

	return (
		<div>
			My name is {name} I'm {age} years old
			<img src={image} alt="" />
		</div>

		
	)
}

export default info
