import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";
import App from "./App.jsx";
import Login from "./components/user/Login.jsx";
import Register from "./components/user/Register.jsx";
import Edit from "./components/user/Edit.jsx";
import Add from "./components/blog/Add.jsx";
import List from "./components/blog/List.jsx";
import EditBlog from "./components/blog/Edit.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/user/:id" element={<Edit />} />
          <Route path="/blog/add" element={<Add />} />
          <Route path="/blog/list" element={<List />} />
          <Route path="/blog/edit/:id" element={<EditBlog />} />
        </Routes>
      </App>
    </BrowserRouter>
  </StrictMode>
);
