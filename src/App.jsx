import { Routes, Route, Navigate } from 'react-router-dom'

// Layouts
import PublicLayout from './layouts/PublicLayout.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import CompanyLayout from './layouts/CompanyLayout.jsx'

// Public pages
import Landing from './pages/public/Landing.jsx'
import Pricing from './pages/public/Pricing.jsx'
import Login from './pages/public/Login.jsx'
import Signup from './pages/public/Signup.jsx'
import PublicProfile from './pages/public/PublicProfile.jsx'
import MarketplaceBrowse from './pages/public/MarketplaceBrowse.jsx'
import MarketplaceProfile from './pages/public/MarketplaceProfile.jsx'

// Influencer pages
import Dashboard from './pages/influencer/Dashboard.jsx'
import ProfileEditor from './pages/influencer/ProfileEditor.jsx'
import InvoiceList from './pages/influencer/InvoiceList.jsx'
import InvoiceCreate from './pages/influencer/InvoiceCreate.jsx'
import Compliance from './pages/influencer/Compliance.jsx'
import Archive from './pages/influencer/Archive.jsx'
import Analytics from './pages/influencer/Analytics.jsx'
import Bookings from './pages/influencer/Bookings.jsx'
import BookingDetail from './pages/influencer/BookingDetail.jsx'
import Reviews from './pages/influencer/Reviews.jsx'
import Settings from './pages/influencer/Settings.jsx'

// Company pages
import CompanyDashboard from './pages/company/CompanyDashboard.jsx'
import CompanyProfile from './pages/company/CompanyProfile.jsx'
import Discover from './pages/company/Discover.jsx'
import DiscoverDetail from './pages/company/DiscoverDetail.jsx'
import Campaigns from './pages/company/Campaigns.jsx'
import CampaignCreate from './pages/company/CampaignCreate.jsx'
import CampaignDetail from './pages/company/CampaignDetail.jsx'
import CompanyReviews from './pages/company/CompanyReviews.jsx'
import CompanySettings from './pages/company/CompanySettings.jsx'

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/marketplace" element={<MarketplaceBrowse />} />
        <Route path="/marketplace/:id" element={<MarketplaceProfile />} />
      </Route>

      {/* Auth (no nav) */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Public bio-link pages — clean layout, no chrome */}
      <Route path="/:username" element={<PublicProfile />} />

      {/* Influencer dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="profile" element={<ProfileEditor />} />
        <Route path="invoices" element={<InvoiceList />} />
        <Route path="invoices/new" element={<InvoiceCreate />} />
        <Route path="compliance" element={<Compliance />} />
        <Route path="archive" element={<Archive />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="bookings/:id" element={<BookingDetail />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Company dashboard */}
      <Route path="/company" element={<CompanyLayout />}>
        <Route index element={<CompanyDashboard />} />
        <Route path="profile" element={<CompanyProfile />} />
        <Route path="discover" element={<Discover />} />
        <Route path="discover/:id" element={<DiscoverDetail />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="campaigns/new" element={<CampaignCreate />} />
        <Route path="campaigns/:id" element={<CampaignDetail />} />
        <Route path="reviews" element={<CompanyReviews />} />
        <Route path="settings" element={<CompanySettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
