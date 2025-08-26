import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Route, Routes } from "react-router"

import "./index.css"
import MainLayout from "./layouts/mainLayout"
import AuthPage from "./pages/authPage/AuthPage"
import CreatePage from "./pages/createPage/CreatePage"
import HomePage from "./pages/homePage/HomePage"
import PostPage from "./pages/postPage/PostPage"
import ProfilePage from "./pages/profilePage/profilePage"
import SearchPage from "./pages/searchPage/SearchPage"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/pin/:id" element={<PostPage />} />
          <Route path="/:username" element={<ProfilePage />} />
          <Route path="/search" element={<SearchPage />} />
        </Route>
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
