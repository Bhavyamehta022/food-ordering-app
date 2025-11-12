//@ts-nocheck
import React from "react";
import ReactDOM from "react-dom/client";
import HeaderComponent from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About";
import Error from "./components/Error";
import Contact from "./components/Contact";
import Menu from "./components/Menu";
import { lazy, Suspense, UserContext, useState, useEffect } from "react";
import Shimmer from "./components/Shimmer";
import UserContext from "./components/UserContext";
import { Provider } from "react-redux";
import { appStore } from "./utils/appStore";
import {Cart} from "./components/Cart";

const Grocery = lazy(() => import("./components/Grocery"));

const root = ReactDOM.createRoot(document.getElementById("root"));

const AppLayout = () => {
  const [userInfo, setUserInfo] = useState(null);
  useEffect(() => {
    const data = {
      name: "Default user",
    };
    setUserInfo(data.name);
  }, []);
  return (
    <Provider store={appStore}>
      <div className="app">
        <HeaderComponent />
        <UserContext.Provider value={{ loggedInUser: userInfo, setUserInfo }}>
          <Outlet />
        </UserContext.Provider>
      </div>
    </Provider>
  );
};
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
        errorElement: <Error />,
      },
      {
        path: "/about",
        element: <About />,
        errorElement: <Error />,
      },
      {
        path: "/contact",
        element: <Contact />,
        errorElement: <Error />,
      },
      {
        path: "/menu/:resId",
        element: <Menu />,
        errorElement: <Error />,
      },
      {
        path: "/cart",
        element: <Cart />,
        errorElement: <Error />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense fallback={<Shimmer />}>
            <Grocery />
          </Suspense>
        ),
        errorElement: <Error />,
      },
    ],
    errorElement: <Error />,
  },
]);
root.render(<RouterProvider router={appRouter} />);
