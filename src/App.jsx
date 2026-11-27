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
        index: "shop" ,
        element: <Shop />
      },
      {
        index: "about" ,
        element: <About />
      },
      {
        index: "content" ,
        element: <Content />
      },
    ]
  },
])
  return (
    <>
    <RouterProvider router={router} />

    </>
  )
}

export default App
