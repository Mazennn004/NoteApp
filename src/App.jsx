import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Components/Login/Login'
import Signup from './Components/Signup/Signup'
import Layout from './Components/Layout/Layout'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import NotesContext from './Contexts/NotesContext'


function App() {
  const [count, setCount] = useState(0)
  const routes=createBrowserRouter([
    {index:true,element:<Login/>},
    {path:'signup',element:<Signup/>},
    {path:'home',element:<ProtectedRoute><Layout/></ProtectedRoute>}
  ])
  return (
    <NotesContext>
      <RouterProvider router={routes}>
  </RouterProvider>
 
    </NotesContext>)
  
}

export default App
