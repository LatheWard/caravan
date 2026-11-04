import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home'
import About from './pages/About'
import Listings from './pages/Listings'
import ListingDetail from './pages/ListingDetail'
import UserDetail from './pages/UserDetail'
import Login from './pages/Login'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // your layout, renders <Outlet />
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'listings', element: <Listings /> },
      { path: 'listings/:id', element: <ListingDetail /> },
      { path: 'users/:id', element: <UserDetail /> },
      { path: 'login', element: <Login /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
