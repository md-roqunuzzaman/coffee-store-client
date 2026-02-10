import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'

import Home from './components/Home.jsx'
import CoffeeForm from './components/CoffeeForm.jsx'
import HomeLayout from './Layout/HomeLayout.jsx'
import CoffeeDetails from './components/CoffeeDetails.jsx'
import CoffeeUpdate from './components/CoffeeUpdate.jsx'
import SignUp from './components/SignUp.jsx'
import SignIn from './components/SignIn.jsx'
import AuthProvider from './components/Auth/AuthProvider.jsx'
import Users from './components/Users/Users.jsx'
import PrivateRoute from './components/Auth/PrivateRoute.jsx'


const router =createBrowserRouter([
 {
    path: "/",
    Component: HomeLayout,
    children: [
      { index: true, Component: Home },
      { path: "coffeeForm", element:<PrivateRoute><CoffeeForm></CoffeeForm></PrivateRoute> },
      {path:'coffees/:id',Component:CoffeeDetails,
        loader:({params})=>fetch(`http://localhost:5000/coffees/${params.id}`)
      },
      {
        path:'coffeeUpdate/:id',Component:CoffeeUpdate,
         loader:({params})=>fetch(`http://localhost:5000/coffees/${params.id}`)
      },
      {path:'signup',
        Component:SignUp
      }
      ,{path:'signin',
        Component:SignIn
      }
      ,{
        path:'users',
        Component:Users
      }
    ]}
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
    <RouterProvider router={router}></RouterProvider>
  </AuthProvider>
  </StrictMode>,
)
