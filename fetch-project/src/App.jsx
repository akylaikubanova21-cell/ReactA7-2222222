import './App.css'
import { RouterProvider } from 'react-router-dom'
import myRouter from './router'

function App() {
 

  return (
    <>
      <div>
        <RouterProvider router={myRouter}></RouterProvider>
      </div>
    </>
  )
}

export default App
