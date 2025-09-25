import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import TemplateHomePage from './pages/TemplateHomePage'
import NotificationPage from './pages/NotificationPage'
import MinimalDashboardTemplate from './pages/templates/MinimalDashboardTemplate'
import DarkDashboardTemplate from './pages/templates/DarkDashboardTemplate'
import ColorfulDashboardTemplate from './pages/templates/ColorfulDashboardTemplate'
import BusinessDashboardTemplate from './pages/templates/BusinessDashboardTemplate'
import CreativeDashboardTemplate from './pages/templates/CreativeDashboardTemplate'
import SoftPastelDashboardTemplate from './pages/templates/SoftPastelDashboardTemplate'
import VueSchedule from './components/VueSchedule'
import Layout from './components/Layout'
import PermissionPage from './pages/PermissionPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/home" element={<TemplateHomePage />} />
        <Route path="/notifications" element={<NotificationPage />} />
        <Route path="/template/minimal-dashboard" element={<MinimalDashboardTemplate />} />
        <Route path="/template/dark-dashboard" element={<DarkDashboardTemplate />} />
        <Route path="/template/colorful-dashboard" element={<ColorfulDashboardTemplate />} />
        <Route path="/template/business-dashboard" element={<BusinessDashboardTemplate />} />
        <Route path="/template/creative-dashboard" element={<CreativeDashboardTemplate />} />
        <Route path="/template/soft-pastel-dashboard" element={<SoftPastelDashboardTemplate />} />
        <Route path="/vue-schedule" element={<Layout><VueSchedule /></Layout>} />
        <Route path="/permissions" element={<Layout><PermissionPage /></Layout>} />
      </Routes>
    </Router>
  )
}

export default App
