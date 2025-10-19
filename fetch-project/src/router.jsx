import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout/Layout'
import About from './pages/About'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Users from './pages/users'
import Servis from './pages/Servis'
import Get from './pages/get'


const myRouter = createBrowserRouter([
	{
		path: '/',
		element: <Layout></Layout>,
		children: [
			{
				path: '',
				element: <Home></Home>,
			},
			{
				path: 'about',
				element: <About></About>,
			},
			{
				path: 'contact',
				element: <Contact></Contact>,
			},
			{
				path: 'users',
				element:<Users></Users> ,
			},
			{
				path: 'servis',
				element:<Servis></Servis> ,
			},
			{
				path: 'get',
				element:<Get></Get> ,
			},
		],
	},
])

export default myRouter
