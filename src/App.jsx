import React from 'react'
import AppLayout from './Components/Layout/AppLayout';
import "./App.css";
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Country from './Pages/Country';
import Contact from './Pages/Contact';
import Error from './Pages/Error';
import CountryDetails from './Components/Layout/CountryDetails';


const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },

      {
        path: "country",
        element: <Country />,
      },
      {
        path: "country/:id",
        element: <CountryDetails />,
      },
    ]

  },



])
const App = () => {

  return <RouterProvider router={router}></RouterProvider>

}

export default App