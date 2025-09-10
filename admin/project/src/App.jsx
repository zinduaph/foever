import { useEffect, useState } from "react";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import { Route, Routes } from "react-router-dom";
import List from "./pages/list";
import { ToastContainer, toast } from "react-toastify";
import Orders from "./pages/orders";
import Add from "./pages/add";
import Login from "./components/login";
export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = "ksh";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : ""
  );
  // this useffect is used when the admin signs in and refresh the page they do'nt have to sign in again
  useEffect(() => {
    localStorage.setItem("token", token);
    console.log(token)
  }, [token]);
  return (
    <>
      <ToastContainer />
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <div className="bg-gray-50 min-h-screen">
          <Navbar setToken={setToken} />
          <hr />
          <div className="w-full flex">
            <Sidebar />
            <div className="w-[70%] mx-auto ml[max(5vw,25px)] my-8 text-gray-600 text-base">
              <Routes>
                <Route path="/" element={<Add token={token}/>} />
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/orders" element={<Orders token={token} />} />
              </Routes>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
