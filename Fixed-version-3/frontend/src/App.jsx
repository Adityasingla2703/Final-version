import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import CreateCampaignPage from './pages/CreateCampaignPage';
import AIAnalysisPage from './pages/AIAnalysisPage';
import DashboardPage from './pages/DashboardPage';
import CampaignHistoryPage from './pages/CampaignHistoryPage';
import AICoachPage from './pages/AICoachPage';
import GlossaryPage from './pages/GlossaryPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* AI Generation Animation Screen */}
          <Route path="/generating" element={<AIAnalysisPage />} />

          {/* App Dashboard Shell */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/campaign/:id" element={<DashboardPage />} />
            <Route path="/create" element={<CreateCampaignPage />} />
            <Route path="/history" element={<CampaignHistoryPage />} />
            <Route path="/coach" element={<AICoachPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
