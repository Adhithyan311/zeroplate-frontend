import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoadingScreen from "../components/common/LoadingScreen";
import NGORegister from "../pages/auth/NGORegister";
// Static imports for core wrappers
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardContainer from "../components/dashboard/DashboardContainer";
import DonationTracker from "../components/donation/DonationTracker";

// Lazy-loaded pages for optimal performance & code splitting
const LandingPage = lazy(() => import("../pages/Landing/LandingPage"));
const UserLogin = lazy(() => import("../pages/Auth/UserLogin"));
const LoginSelection = lazy(() => import("../pages/Auth/LoginSelection"));
const DonorNGOLogin = lazy(() => import("../pages/Auth/DonorNGOLogin"));
const AdminLogin = lazy(() => import("../pages/Auth/AdminLogin"));

const DonorDashboard = lazy(() => import("../pages/Donor/DonorDashboard"));
const VolunteerDashboard = lazy(() => import("../pages/Volunteer/VolunteerDashboard"));
const AvailableMissionsPage = lazy(() => import("../pages/Volunteer/AvailableMissionsPage"));
const AcceptedMissionsPage = lazy(() => import("../pages/Volunteer/AcceptedMissionsPage"));
const MissionHistoryPage = lazy(() => import("../pages/Volunteer/MissionHistoryPage"));
const NavigationPage = lazy(() => import("../pages/Volunteer/NavigationPage"));
const EmergencyAlertsPage = lazy(() => import("../pages/Volunteer/EmergencyAlertsPage"));
const LeaderboardPage = lazy(() => import("../pages/Volunteer/LeaderboardPage"));
const NgoDashboard = lazy(() => import("../pages/NGO/NgoDashboard"));
const AdminDashboard = lazy(() => import("../pages/Admin/AdminDashboard"));

const DonateFood = lazy(() => import("../pages/Donor/DonateFood"));
const DonationHistory = lazy(() => import("../pages/Donations/DonationHistory"));
const DonationDetailsPage = lazy(() => import("../pages/Donations/DonationDetailsPage"));

const ImpactAnalyticsPage = lazy(() => import("../pages/Impact/ImpactAnalyticsPage"));
const RewardsPage = lazy(() => import("../pages/Rewards/RewardsPage"));
const CommunityPage = lazy(() => import("../pages/Community/CommunityPage"));
const MessagesPage = lazy(() => import("../pages/Messages/MessagesPage"));
const NotificationsPage = lazy(() => import("../pages/Notifications/NotificationsPage"));
const ProfilePage = lazy(() => import("../pages/Profile/ProfilePage"));
const SettingsPage = lazy(() => import("../pages/Settings/SettingsPage"));
const NGOMap = lazy(() => import("../pages/Maps/NGOMap"));

const IncomingDonationsPage = lazy(() => import("../pages/NGO/IncomingDonationsPage"));
const FoodInventoryPage = lazy(() => import("../pages/NGO/FoodInventoryPage"));
const BeneficiariesPage = lazy(() => import("../pages/NGO/BeneficiariesPage"));
const DistributionPage = lazy(() => import("../pages/NGO/DistributionPage"));
const VolunteerManagementPage = lazy(() => import("../pages/NGO/VolunteerManagementPage"));
const NgoAnalyticsPage = lazy(() => import("../pages/NGO/NgoAnalyticsPage"));

const UsersPage = lazy(() => import("../pages/Admin/UsersPage"));
const NgosPage = lazy(() => import("../pages/Admin/NgosPage"));
const VolunteersPage = lazy(() => import("../pages/Admin/VolunteersPage"));
const AdminDonationsPage = lazy(() => import("../pages/Admin/AdminDonationsPage"));
const AdminAnalyticsPage = lazy(() => import("../pages/Admin/AdminAnalyticsPage"));
const ReportsPage = lazy(() => import("../pages/Admin/ReportsPage"));
const AiInsightsPage = lazy(() => import("../pages/Admin/AiInsightsPage"));
const SystemHealthPage = lazy(() => import("../pages/Admin/SystemHealthPage"));
const AuditLogsPage = lazy(() => import("../pages/Admin/AuditLogsPage"));

const ForbiddenPage = lazy(() => import("../pages/Common/ForbiddenPage"));
const NotFoundPage = lazy(() => import("../pages/Common/NotFoundPage"));
const ServerErrorPage = lazy(() => import("../pages/Common/ServerErrorPage"));
const MaintenancePage = lazy(() => import("../pages/Common/MaintenancePage"));
const NoInternetPage = lazy(() => import("../pages/Common/NoInternetPage"));
const ComingSoonPage = lazy(() => import("../pages/Common/ComingSoonPage"));

function TrackingWrapper() {
  return (
    <DashboardLayout role="donor" roleTag="Donor">
      <DashboardContainer maxWidth="max-w-5xl">
        <DonationTracker />
      </DashboardContainer>
    </DashboardLayout>
  );
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingScreen message="Loading ZeroPlate AI..." />}>
        <Routes>
          {/* Landing */}
          <Route path="/" element={<LandingPage />} />

          {/* Authentication */}
          <Route path="/login" element={<UserLogin />} />
          <Route path="/choose-login" element={<LoginSelection />} />
          <Route path="/donor-ngo-login" element={<DonorNGOLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/ngo/register" element={<NGORegister />} />
          {/* Dashboard Role Routes */}
          <Route path="/donor" element={<DonorDashboard />} />
          <Route path="/volunteer" element={<VolunteerDashboard />} />
          <Route path="/ngo" element={<NgoDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Volunteer Mission & Community Routes (Module 4B & 4C) */}
          <Route path="/available-missions" element={<AvailableMissionsPage />} />
          <Route path="/accepted-missions" element={<AcceptedMissionsPage />} />
          <Route path="/mission-history" element={<MissionHistoryPage />} />
          <Route path="/navigation" element={<NavigationPage />} />
          <Route path="/emergency-alerts" element={<EmergencyAlertsPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />

          {/* NGO Mission & Inventory Management Routes (Module 5B & 5C) */}
          <Route path="/incoming-donations" element={<IncomingDonationsPage />} />
          <Route path="/food-inventory" element={<FoodInventoryPage />} />
          <Route path="/beneficiaries" element={<BeneficiariesPage />} />
          <Route path="/distribution" element={<DistributionPage />} />
          <Route path="/volunteer-management" element={<VolunteerManagementPage />} />
          <Route path="/ngo-analytics" element={<NgoAnalyticsPage />} />

          {/* Admin Platform Management Routes (Module 6B & 6C) */}
          <Route path="/users" element={<UsersPage />} />
          <Route path="/ngos" element={<NgosPage />} />
          <Route path="/volunteers" element={<VolunteersPage />} />
          <Route path="/admin/donations" element={<AdminDonationsPage />} />
          <Route path="/analytics" element={<AdminAnalyticsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/ai-insights" element={<AiInsightsPage />} />
          <Route path="/system-health" element={<SystemHealthPage />} />
          <Route path="/audit-logs" element={<AuditLogsPage />} />

          {/* Donation Management Pages */}
          <Route path="/donate" element={<DonateFood />} />
          <Route path="/donations" element={<DonationHistory />} />
          <Route path="/donations/:id" element={<DonationDetailsPage />} />
          <Route path="/tracking" element={<TrackingWrapper />} />
          <Route path="/impact" element={<ImpactAnalyticsPage />} />

          {/* Donor Experience Pages (Module 3C) */}
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />

          {/* Maps & History */}
          <Route path="/map" element={<NGOMap />} />
          <Route path="/history" element={<DonationHistory />} />

          {/* Common System & Error Pages (Module 7C) */}
          <Route path="/403" element={<ForbiddenPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="/500" element={<ServerErrorPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="/offline" element={<NoInternetPage />} />
          <Route path="/coming-soon" element={<ComingSoonPage />} />

          {/* Fallback 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRouter;