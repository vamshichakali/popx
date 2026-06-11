import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Welcome from "./components/Welcome";
import Login from "./components/Login";
import CreateAccount from "./components/CreateAccount";
import AccountSettings from "./components/AccountSettings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Welcome />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <CreateAccount />,
  },
  {
    path: "/account",
    element: <AccountSettings />,
  },
]);

function App() {
  return (
    <div className="max-w-sm mx-auto min-h-screen bg-[#F7F8F9]">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;