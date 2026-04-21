import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink, Outlet } from 'react-router-dom'
import './index.css'
import Home from './pages/Home'
import About from './pages/About'
import Game from './pages/Game'
import NotFound from './pages/NotFound'

function Layout() {
  return (
    <div className="app">
      <nav className="nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/game">Game</NavLink>
      </nav>
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">built with Claude · deployed on Netlify</footer>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="game" element={<Game />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
