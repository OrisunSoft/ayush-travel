import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

// Home ships in the main bundle; every other page is split into its own chunk.
const Destinations = lazy(() => import('./pages/Destinations'))
const TourPackages = lazy(() => import('./pages/TourPackages'))
const BusServices = lazy(() => import('./pages/BusServices'))
const RoutesFares = lazy(() => import('./pages/RoutesFares'))
const About = lazy(() => import('./pages/About'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/Blog').then((m) => ({ default: m.BlogPost })))
const Contact = lazy(() => import('./pages/Contact'))
const Enquiry = lazy(() => import('./pages/Enquiry'))
const Privacy = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Privacy })))
const Terms = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Terms })))
const NotFound = lazy(() => import('./pages/NotFound'))

// Data-driven detail pages (59 in total — see src/data/*).
const detail = (name) => lazy(() => import('./pages/Details').then((m) => ({ default: m[name] })))
const VehiclePage = detail('VehiclePage')
const SeaterPage = detail('SeaterPage')
const ServicePage = detail('ServicePage')
const PackagePage = detail('PackagePage')
const DestinationPage = detail('DestinationPage')
const RoutePage = detail('RoutePage')
const AreaPage = detail('AreaPage')

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="destinations/:id" element={<DestinationPage />} />
        <Route path="tour-packages" element={<TourPackages />} />
        <Route path="tour-packages/:id" element={<PackagePage />} />
        <Route path="bus-services" element={<BusServices />} />
        <Route path="fleet/:id" element={<VehiclePage />} />
        <Route path="rent/:slug" element={<SeaterPage />} />
        <Route path="services/:id" element={<ServicePage />} />
        <Route path="routes-fares" element={<RoutesFares />} />
        <Route path="routes/:id" element={<RoutePage />} />
        <Route path="areas/:id" element={<AreaPage />} />
        <Route path="about" element={<About />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="contact" element={<Contact />} />
        <Route path="enquiry" element={<Enquiry />} />
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
