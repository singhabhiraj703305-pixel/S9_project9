import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import styled from 'styled-components'
import "bootstrap/dist/css/bootstrap.min.css";

const Page = styled.div`
  min-height: 100vh;
  background-color: #4087cd; 
  padding: 40px;
  font-family: Arial, sans-serif;
`;
const Page1 = styled.div`
  min-height: 100vh;
  background-color: #cda040;
  padding: 40px;
  font-family: Arial, sans-serif;
  color: white;
`;
const Button = styled.button`
  background-color: #4CAF50; 
  border: none;
  color: white;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  margin: 4px 2px;
  cursor: pointer;
`;
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Page>
        <h1>This is styled component for div with special styled</h1>
       <Button>
         <h1>Tstyled component for Button with special styled</h1>
       </Button>
                    <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
                    
    </Page>
     <br></br>
     <Page1>
      <h1>This is styled component for div with special styled</h1>
      <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
     </Page1>
     <br></br>
     
    </>
  )
}

export default App
