import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import BookAdd from "./components/BookAdd.jsx";
import App from "./App.jsx";
import Error from "./components/ErrorMain.jsx";
import About from "./components/about.jsx";
import BookDetails from "./components/BookDetails.jsx";
import BooksProvider from "./context/BooksProvider.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./components/RootLayout.jsx";
import { Provider } from "react-redux";
import appStore from "./ultis/AppStore.js";
import CartPage from "./components/CartPage.jsx";

const appRouter = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <App />,
          errorElement: <Error />,
        },
        {
          path: "about",
          element: <About />,
          errorElement: <Error />,
        },
        {
          path: "cart",
          element: <CartPage />,
          errorElement: <Error />,
        },
        {
          path: "add-book",
          element: <BookAdd />,
          errorElement: <Error />,
        },
        {
          path: "books/:id",
          element: <BookDetails />,
          errorElement: <Error />,
        },
      ],
    },
  ],
  {
    basename: "/RoseBookStore-App",
  },
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BooksProvider>
      <Provider store={appStore}>
        <RouterProvider router={appRouter} />
      </Provider>
    </BooksProvider>
  </StrictMode>,
);
