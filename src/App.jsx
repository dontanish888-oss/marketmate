import React, { useEffect, useState } from 'react';
import { AppStateProvider } from './context/AppStateContext';
import AppShell from './components/AppShell';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import BusinessProfilePage from './pages/BusinessProfilePage';
import ContentStudioPage from './pages/ContentStudioPage';
import CustomerSegmentsPage from './pages/CustomerSegmentsPage';
import CampaignPlannerPage from './pages/CampaignPlannerPage';

const PATH_TO_ROUTE = {
  '/': 'landing',
  '/dashboard': 'dashboard',
  '/profile': 'profile',
  '/studio': 'studio',
  '/segments': 'segments',
  '/planner': 'planner',
};

const ROUTE_TO_PATH = {
  landing: '/',
  dashboard: '/dashboard',
  profile: '/profile',
  studio: '/studio',
  segments: '/segments',
  planner: '/planner',
};

function getRouteFromLocation() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_ROUTE[path] || 'landing';
}

function MarketMateRouter() {
  const [route, setRoute] = useState(getRouteFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextRoute) => {
    const targetPath = ROUTE_TO_PATH[nextRoute] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (route === 'landing') {
    return <LandingPage onEnterApp={(target = 'dashboard') => navigate(target)} />;
  }

  return (
    <AppShell activeRoute={route} onNavigate={navigate}>
      {route === 'dashboard' && <DashboardPage onNavigate={navigate} />}
      {route === 'profile' && <BusinessProfilePage />}
      {route === 'studio' && <ContentStudioPage />}
      {route === 'segments' && <CustomerSegmentsPage />}
      {route === 'planner' && <CampaignPlannerPage />}
    </AppShell>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <MarketMateRouter />
    </AppStateProvider>
  );
}
