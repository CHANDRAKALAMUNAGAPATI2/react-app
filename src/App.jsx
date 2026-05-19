import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { MainLayout } from './Layout/MainLayout'
import { BrowserRouter } from 'react-router-dom'
import { Counter } from './Pages/Counter'

function App() {
  return (
    <>

   { <BrowserRouter>

   <MainLayout/> 
   </BrowserRouter>
     }


    
    </>
  )
}

export default App
