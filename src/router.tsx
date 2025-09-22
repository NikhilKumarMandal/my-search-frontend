import { createBrowserRouter } from "react-router-dom";
import Root from "./Layouts/Root";
import Dashboard from "./Layouts/Dashboard";
import NoAuth from "./Layouts/NoAuth";
import HomePage from "./page/homePage/HomePage";
import LoginPage from "./page/loginPage/Login";
import LandingPage from "./page/LandingPage/Page";
import Register from "./page/Register/Login";
import DocsPage from "./page/DocsPage/Page";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "",
        element: <Dashboard />,
        children: [
          {
            path: "/",
            element: <HomePage/>
          },
          {
            path: "/docs",
            element: <DocsPage/>
          }
        ],
      },
      {
        path: "/auth",
        element: <NoAuth />,
        children: [
          {
            path: "sign-in",
            element: <LoginPage/>
          },
          {
            path: "landing",
            element:<LandingPage/>
          },
          {
            path: "sign-up",
            element: <Register/>
          }

        ],
      },
    ],
  },
]);
