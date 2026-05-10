import MarketplaceBrowse from '../public/MarketplaceBrowse.jsx'

// Same UI as the public marketplace, but routes to /company/discover/:id
export default function Discover() {
  return <MarketplaceBrowse basePath="/company/discover" titleKey="dashboard.discover" subtitleKey="marketplace.subtitle" />
}
