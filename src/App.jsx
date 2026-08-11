import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About"; 
import Contact from "./pages/Contact";
import Bedroom from "./pages/Bedaroomm";
import Corner from "./pages/Corner";
import Studytable from "./pages/Studytable";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/Home", element: <Home /> },
        {
          path: "/About",
          element: <About />,
        },
        {
          path: "/Contact",
          element: <Contact />,
        },
        {
          path:"/Bedroom",
          element:<Bedroom/>
        },
        {
          path:"/Corner",
          element:<Corner/>
        },
        {
          path:"/Studytable",
          element:<Studytable/>
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
export default App;
