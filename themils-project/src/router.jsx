import { createBrowserRouter } from 'react-router-dom'; 
import Layout from './components/layout/Layout';
import Home from './pages/Home'
import About  from './pages/About';

const myRouter = createBrowserRouter ([
	{
		path:"/",
    element: <Layout></Layout>,
		children:[
			{
				path:"",
				element: <Home></Home>,
			},
			{
				path:"about",
				element: <About></About>,
			},
		]
	}
])

export default myRouter