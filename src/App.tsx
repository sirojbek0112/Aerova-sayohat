/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { AerovaProvider } from './context/AerovaContext';
import { Layout } from './components/Layout';
import { LoadingScreen } from './components/LoadingScreen';
import { HomePage } from './pages/HomePage';
import { FlightsPage } from './pages/FlightsPage';
import { FlightDetailPage } from './pages/FlightDetailPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { HotelsPage } from './pages/HotelsPage';
import { HotelDetailPage } from './pages/HotelDetailPage';
import { PackagesPage } from './pages/PackagesPage';
import { WorldMapPage } from './pages/WorldMapPage';
import { TripPlannerPage } from './pages/TripPlannerPage';
import { VisaInfoPage } from './pages/VisaInfoPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { WishlistPage } from './pages/WishlistPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { ProfilePage } from './pages/ProfilePage';
import { AboutPage, ContactPage, FaqPage } from './pages/InfoPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

function SmoothScrollManager() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AerovaProvider>
        <HashRouter>
          <SmoothScrollManager />
          <LoadingScreen />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/flights" element={<FlightsPage />} />
              <Route path="/flights/:id" element={<FlightDetailPage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
              <Route path="/hotels" element={<HotelsPage />} />
              <Route path="/hotels/:id" element={<HotelDetailPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/map" element={<WorldMapPage />} />
              <Route path="/planner" element={<TripPlannerPage />} />
              <Route path="/visa" element={<VisaInfoPage />} />
              <Route path="/bookings" element={<MyBookingsPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </AerovaProvider>
    </MotionConfig>
  );
}
