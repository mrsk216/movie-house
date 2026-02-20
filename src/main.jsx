import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './assets/css/style.css'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import App from './App.jsx'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Movie from './pages/Movie'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/movies',
    element: <App />,
    children: [
      {path: '/movies', element: <Movies />},
      {path: '/movies/:id', element: <Movie />}
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={routes} />
)
