import './App.css'
import MyComponent from './About'
import Info from './info'

function App() {
  
  return (
    <>
      Hello World
      {/* <MyComponent></MyComponent> */}
      <Info student={true} name="Akylai" age={18} 
      image="https://i.pinimg.com/736x/ff/11/d6/ff11d6c533af4922c6e3080fd4affd86.jpg"></Info>
      <Info student={false} name="Adilet" age={18} image=""></Info>
      <Info student={false} name="Mendi" age={18} image=""></Info>
      <Info student={true} name="Aigerim" age={18} image=""></Info>
      <Info student={false} name="Adilet" age={18} image=""></Info>

      <div style={{width: "250px", height:"250px",backgroundColor:"black", borderRadius:"100%",}}></div>
      
    </>
  )
}

export default App




