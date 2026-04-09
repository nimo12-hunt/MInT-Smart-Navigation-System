import React, { useState } from "react";
import {
  FiSave,
  FiUser,
  FiLock,
  FiBell,
  FiGlobe,
  FiMail,
  FiShield,
  FiDatabase,
  FiClock,
  FiUsers,
  FiRefreshCw,
  FiServer,
  FiActivity,
  FiCpu,
} from "react-icons/fi";
import { toast, Toaster } from "react-hot-toast";

const Settings = () => {
  // FIXED: Removed the useLanguage hook call here
  const [settings, setSettings] = useState({
    siteName: "MINT Navigator",
    adminEmail: "admin@mint.gov.et",
    language: "en",
    theme: "light",
    notifications: true,
    autoBackup: false,
    emailAlerts: true,
    twoFactorAuth: false,
    sessionTimeout: "30",
    dataRetention: "90",
    maxLoginAttempts: "5",
    apiEndpoint: "https://api.mint.gov.et/v1",
    maintenanceMode: false,
  });

  const handleSave = () => {
    toast.success(
      <div className="flex items-center gap-2">
        <span className="text-xl">⚙️</span>
        <span>Settings saved successfully!</span>
      </div>,
    );
  };

  const handleLanguageChange = (lang) => {
    // FIXED: Removed setLanguage(lang) because the context file is gone
    setSettings({ ...settings, language: lang });
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-800 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">System Settings</h1>
        <p className="text-slate-300">
          Configure and customize your admin panel
        </p>
      </div>

      {/* System Status Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
              <FiServer />
            </div>
            <div>
              <p className="text-xs text-gray-500">API Status</p>
              <p className="font-semibold text-green-600">Connected</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
              <FiDatabase />
            </div>
            <div>
              <p className="text-xs text-gray-500">Database</p>
              <p className="font-semibold">156 MB</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
              <FiUsers />
            </div>
            <div>
              <p className="text-xs text-gray-500">Active Admins</p>
              <p className="font-semibold">3 online</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600">
              <FiActivity />
            </div>
            <div>
              <p className="text-xs text-gray-500">Last Backup</p>
              <p className="font-semibold">2024-03-12</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FiGlobe className="text-emerald-600" /> General Settings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Site Name
                </label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) =>
                    setSettings({ ...settings, siteName: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Email
                </label>
                <input
                  type="email"
                  value={settings.adminEmail}
                  onChange={(e) =>
                    setSettings({ ...settings, adminEmail: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Endpoint
                </label>
                <input
                  type="text"
                  value={settings.apiEndpoint}
                  onChange={(e) =>
                    setSettings({ ...settings, apiEndpoint: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Default Language
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleLanguageChange("en")}
                    className={`px-4 py-2 rounded-lg border transition ${
                      settings.language === "en"
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => handleLanguageChange("am")}
                    className={`px-4 py-2 rounded-lg border transition ${
                      settings.language === "am"
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    አማርኛ
                  </button>
                  <button
                    onClick={() => handleLanguageChange("om")}
                    className={`px-4 py-2 rounded-lg border transition ${
                      settings.language === "om"
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    Oromiffa
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FiBell className="text-amber-600" /> Notification Settings
            </h2>
            <div className="space-y-3">
              <ToggleSwitch
                label="Email Notifications"
                description="Receive email alerts for new feedback"
                checked={settings.notifications}
                onChange={(val) =>
                  setSettings({ ...settings, notifications: val })
                }
              />
              <ToggleSwitch
                label="Email Alerts"
                description="Get notified about system updates"
                checked={settings.emailAlerts}
                onChange={(val) =>
                  setSettings({ ...settings, emailAlerts: val })
                }
              />
              <ToggleSwitch
                label="Auto Backup"
                description="Automatically backup data daily"
                checked={settings.autoBackup}
                onChange={(val) =>
                  setSettings({ ...settings, autoBackup: val })
                }
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FiShield className="text-purple-600" /> Security Settings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Timeout (minutes)
                </label>
                <input
                  type="number"
                  value={settings.sessionTimeout}
                  onChange={(e) =>
                    setSettings({ ...settings, sessionTimeout: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Login Attempts
                </label>
                <input
                  type="number"
                  value={settings.maxLoginAttempts}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      maxLoginAttempts: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data Retention (days)
                </label>
                <input
                  type="number"
                  value={settings.dataRetention}
                  onChange={(e) =>
                    setSettings({ ...settings, dataRetention: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="flex items-center">
                <ToggleSwitch
                  label="Two-Factor Authentication"
                  description="Enhanced security"
                  checked={settings.twoFactorAuth}
                  onChange={(val) =>
                    setSettings({ ...settings, twoFactorAuth: val })
                  }
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FiUser className="text-emerald-600" /> Admin Profile
            </h2>
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
                A
              </div>
              <h3 className="font-semibold">Administrator</h3>
              <p className="text-sm text-gray-500">admin@mint.gov.et</p>
            </div>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-sm font-medium">
                Edit Profile
              </button>
              <button className="w-full px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition text-sm font-medium">
                Change Password
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl shadow-sm p-6 text-white">
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition text-sm flex items-center gap-2">
                <FiRefreshCw /> Clear Cache
              </button>
              <button className="w-full px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition text-sm flex items-center gap-2">
                <FiDatabase /> Backup Now
              </button>
              <button className="w-full px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition text-sm flex items-center gap-2">
                <FiMail /> Test Email
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              System Information
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Version</span>
                <span className="font-medium">2.0.0</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Environment</span>
                <span className="font-medium text-emerald-600">Production</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Node Version</span>
                <span className="font-medium">v18.17.0</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">MongoDB</span>
                <span className="font-medium text-green-600">Connected</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition font-medium shadow-sm flex items-center gap-2"
        >
          <FiSave /> Save Changes
        </button>
      </div>
    </div>
  );
};

const ToggleSwitch = ({ label, description, checked, onChange }) => {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div>
        <p className="font-medium text-sm">{label}</p>
        {description && <p className="text-xs text-gray-500">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          checked ? "bg-emerald-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? "transform translate-x-6" : ""
          }`}
        />
      </button>
    </div>
  );
};

export default Settings;
