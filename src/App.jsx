import './App.css'
import MainLayout from './layouts/MainLayout'
import About from './pages/About/About'
import Content from './pages/Content/Content'
import Home from './pages/Home/Home'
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
