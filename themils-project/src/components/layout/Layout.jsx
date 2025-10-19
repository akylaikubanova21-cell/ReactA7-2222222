import React from 'react'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
	return (
		<div>
			<Header></Header>
			<Footer></Footer>
			<Outlet></Outlet>
		</div>
	)
}

export default Layout
