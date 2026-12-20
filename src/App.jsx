import './App.css'
import MainLayout from './layouts/MainLayout'
import About from './pages/About/About'
import Content from './pages/Content/Content'
import CreateAccount from './pages/CreateAcount/CreateAcount'
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'

import Shop from './pages/Shop/Shop'
import { createBrowserRouter , RouterProvider } from "react-router-dom"

function App() {
const router = createBrowserRouter([
  {
    path:"/" ,
    element: <MainLayout />,
    children: [
      {
        index: true ,
        element: <Home />
      },
      {
        path: "/shop" ,
        element: <Shop />
      },
      {
        path: "/about" ,
        element: <About />
      },
      {
        path: "/content" ,
        element: <Content />
      },
      {
        path: "/login" ,
        element: <Login/>
      },
      {
        path:'/create-account' ,
        element : <CreateAccount/>
      }
    ]
  },
],{
  basename:"/market"
}
)

  return (
    < >
    <RouterProvider router={router} />

    </>
  )
}

export default App
