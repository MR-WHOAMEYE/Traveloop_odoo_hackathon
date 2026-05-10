/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthPage } from "./components/ui/auth-page";
import { Dashboard } from "./pages/Dashboard";
import { CreateTrip } from "./pages/CreateTrip";
import { Profile } from "./pages/Profile";
import { MyTrips } from "./pages/MyTrips";
import { Search } from "./pages/Search";
import { ItineraryBuilder } from "./pages/ItineraryBuilder";
import { ItineraryView } from "./pages/ItineraryView";
import { Budget } from "./pages/Budget";
import { PackingList } from "./pages/PackingList";
import { Community } from "./pages/Community";
import { PublicItinerary } from "./pages/PublicItinerary";
import { TripNotes } from "./pages/TripNotes";
import { Invoice } from "./pages/Invoice";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/trips/new" element={<CreateTrip />} />
        <Route path="/trips/:id/builder" element={<ItineraryBuilder />} />
        <Route path="/trips/:id" element={<ItineraryView />} />
        <Route path="/trips/:id/budget" element={<Budget />} />
        <Route path="/trips/:id/packing" element={<PackingList />} />
        <Route path="/trips/:id/notes" element={<TripNotes />} />
        <Route path="/trips/:id/invoice" element={<Invoice />} />
        <Route path="/community" element={<Community />} />
        <Route path="/trips/public/:id" element={<PublicItinerary />} />
        <Route path="/trips" element={<MyTrips />} />
        <Route path="/search" element={<Search />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}



