import React from 'react'
import Header from '../header/Header'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
	return (
		<div>
			<Header></Header>
			<Outlet></Outlet>
			<Footer></Footer>

		</div>
	)
}

export default Layout
