import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'

import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import RegisterBusiness from './pages/RegisterBusiness.jsx'
import WeatherTransport from './pages/WeatherTransport.jsx'
import Marketplace from './pages/Marketplace.jsx'
import PlanTrip from './pages/PlanTrip.jsx'
import Certificate from './pages/Certificate.jsx'
import Payment from './pages/Payment.jsx'
import PlaceDetails from './pages/PlaceDetails.jsx'
import Login from './pages/Login.jsx'
import Gallery from './pages/Gallery.jsx'
import Guides from './pages/Guides.jsx'

function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">Jharkhand Tourism</div>
        <nav className="nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/plan">Plan Your Trip</NavLink>
          <NavLink to="/marketplace">Local Marketplace</NavLink>
          <NavLink to="/guides">Local Guides</NavLink>
          <NavLink to="/weather">Weather & Transport</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/login" className="cta">Login</NavLink>
        </nav>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">© {new Date().getFullYear()} Jharkhand Tourism</footer>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/contact"
          element={
            <Layout>
              <Contact />
            </Layout>
          }
        />
        <Route
          path="/register"
          element={
            <Layout>
              <RegisterBusiness />
            </Layout>
          }
        />
        <Route
          path="/weather"
          element={
            <Layout>
              <WeatherTransport />
            </Layout>
          }
        />
        <Route
          path="/marketplace"
          element={
            <Layout>
              <Marketplace />
            </Layout>
          }
        />
        <Route
          path="/plan"
          element={
            <Layout>
              <PlanTrip />
            </Layout>
          }
        />
        <Route
          path="/certificate"
          element={
            <Layout>
              <Certificate />
            </Layout>
          }
        />
        <Route
          path="/payment"
          element={
            <Layout>
              <Payment />
            </Layout>
          }
        />
        <Route
          path="/place/:slug"
          element={
            <Layout>
              <PlaceDetails />
            </Layout>
          }
        />
        <Route
          path="/login"
          element={
            <Layout>
              <Login />
            </Layout>
          }
        />
        <Route
          path="/gallery"
          element={
            <Layout>
              <Gallery />
            </Layout>
          }
        />
        <Route
          path="/guides"
          element={
            <Layout>
              <Guides />
            </Layout>
          }
        />
        <Route path="*" element={<Layout>Not found</Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
