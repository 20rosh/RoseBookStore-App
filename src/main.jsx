
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import BookAdd from './components/BookAdd.jsx'
import App from './App.jsx'
import Error from './components/ErrorMain.jsx'
import About from './components/about.jsx'
import BookDetails from './components/BookDetails.jsx'
import BooksProvider from './context/BooksProvider.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const appRouter = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      errorElement: <Error />,
    },
    {
      path: '/about',
      element: <About />,
      errorElement: <Error />,
    },
    {
      path: '/add-book',
      element: <BookAdd />,
      errorElement: <Error />,
    },{
    path: '/books/:id',
      element: <BookDetails />,
      errorElement: <Error />,
    },  
  ],
  {
    basename: '/RoseBookStore-App',
  }
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BooksProvider>
      <RouterProvider router={appRouter} />
    </BooksProvider>
  </StrictMode>,
)
