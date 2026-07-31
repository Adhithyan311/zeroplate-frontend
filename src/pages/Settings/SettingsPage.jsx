import React, { useState } from "react";
import { User, Shield, Bell, Eye, Lock, Save, Camera, Check } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card, { CardHeader, CardTitle, CardContent } from "../../components/common/Card";
import Input, { Toggle } from "../../components/common/Input";
import Button from "../../components/common/Button";

function SettingsPage({ role }) {
  const activeRole = role || localStorage.getItem("userRole") || "admin";
  const [activeTab, setActiveTab] = useState("Account");
  const [saved, setSaved] = useState(false);

  const [formData, setFormData] = useState({
    name: "System Administrator",
    email: "admin@zeroplate.ai",
    phone: "+91 98765 00000",
    location: "Kochi, Kerala, India",
    emailNotifications: true,
    pushNotifications: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout role={activeRole} roleTag={`${activeRole.charAt(0).toUpperCase() + activeRole.slice(1)} Portal`}>
      <DashboardContainer maxWidth="max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Settings
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your profile, security, and notification preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Navigation (4 cols) */}
          <div className="md:col-span-4 space-y-1">
            {["Account", "Privacy", "Notifications", "Appearance", "Security", "Connected Accounts"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold transition flex items-center justify-between ${
                  activeTab === tab
                    ? "bg-emerald-500 text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-100"
                }`}
              >
                <span>{tab}</span>
              </button>
            ))}
          </div>

          {/* Main Settings Form (8 cols) */}
          <div className="md:col-span-8">
            <Card padding="md">
              <CardHeader>
                <CardTitle className="text-base">Account Settings</CardTitle>
              </CardHeader>

              <CardContent className="pt-2">
                <form onSubmit={handleSave} className="space-y-6">
                  {/* Avatar Upload */}
                  <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                      alt="Profile Avatar"
                      className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
                    />
                    <div>
                      <Button variant="outline" size="sm" icon={Camera}>
                        Change Photo
                      </Button>
                      <span className="text-[10px] text-slate-400 block mt-1">JPG, PNG up to 2MB</span>
                    </div>
                  </div>

                  <Input
                    label="Public Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />

                  <Input
                    label="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />

                  <Input
                    label="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Preferences</h4>
                    <Toggle
                      label="Email Notifications"
                      description="Receive updates on donation status & rewards"
                      enabled={formData.emailNotifications}
                      onChange={(val) => setFormData({ ...formData, emailNotifications: val })}
                    />
                    <Toggle
                      label="Push Notifications"
                      description="Instant alerts for emergency rescues"
                      enabled={formData.pushNotifications}
                      onChange={(val) => setFormData({ ...formData, pushNotifications: val })}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    {saved ? (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <Check className="w-4 h-4" /> Changes Saved!
                      </span>
                    ) : <span />}
                    <Button type="submit" variant="primary" size="md" icon={Save}>
                      Save Changes
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardContainer>
    </DashboardLayout>
  );
}

export default SettingsPage;
