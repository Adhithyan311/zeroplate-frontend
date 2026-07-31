import React, { useState, useEffect } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";
import PageTransition from "../components/common/PageTransition";
import NotificationsDrawer from "../components/notifications/NotificationsDrawer";
import GlobalSearchModal from "../components/search/GlobalSearchModal";
import ZeroPlateAiAssistant from "../components/ai/ZeroPlateAiAssistant";

function DashboardLayout({
  children,
  role = "donor",
  user,
  notificationCount = 3,
  onSearch,
  rightHeaderActions,
  title,
  subtitle,
  rescueMode = false,
  onToggleRescueMode,
  roleTag,
  menuItems,
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Ctrl+K Global Shortcut Listener
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F8FAFC]">
      {/* Reusable Sidebar Navigation */}
      <Sidebar
        role={role}
        roleTag={roleTag}
        menuItems={menuItems}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        rescueMode={rescueMode}
        onToggleRescueMode={onToggleRescueMode}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Sticky Header Bar */}
        <Header
          role={role}
          user={user}
          notificationCount={notificationCount}
          onSearch={() => setIsSearchOpen(true)}
          onToggleSidebar={() => setIsSidebarOpen(true)}
          onNotificationClick={() => setIsNotificationOpen(true)}
          rightActions={rightHeaderActions}
          title={title}
          subtitle={subtitle}
        />

        {/* Dynamic View Container - Independent Scroll Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>

      {/* Reusable Notifications Drawer Overlay */}
      <NotificationsDrawer
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />

      {/* Reusable Global Search Modal Overlay (Ctrl + K) */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Floating ZeroPlate AI Assistant Widget */}
      <ZeroPlateAiAssistant role={role} />
    </div>
  );
}

export default DashboardLayout;