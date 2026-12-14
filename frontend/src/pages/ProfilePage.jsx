
import React, { useEffect, useState } from 'react';

import {
  User,
  Mail,
  Phone,
  Globe,
  Camera,
  Lock,
  Bell,
  LogOut,
  Save,
  Edit3,
  X,
  Check,
} from 'lucide-react';

import { useApp } from '../context';
import { readFileAsDataURL } from '../utils';

import {
  updateUserProfile,
  changePassword as changePasswordAPI,
} from '../services/userService';

export function ProfilePage() {
  const {
    currentUser,
    navigate,
    logout,
    showToast,
    lang,
    setLang,
    refreshUserProfile,
  } = useApp();

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [form, setForm] = useState({
    fullName: currentUser?.fullName ?? '',
    email: currentUser?.email ?? '',
    mobile: currentUser?.mobile ?? '',
    preferredLanguage:
      currentUser?.preferredLanguage === 'hi'
        ? 'en'
        : currentUser?.preferredLanguage ?? lang,
    photo: currentUser?.photo ?? '',
  });

  const [pwd, setPwd] = useState({
    current: '',
    next: '',
    confirm: '',
  });

  const [notifSettings, setNotifSettings] = useState({
    breaking: true,
    latest: true,
    local: true,
    district: true,
  });

  const [tab, setTab] = useState('profile');

  // Update the form when the backend profile loads.
  useEffect(() => {
    if (!currentUser) return;

    setForm((previous) => ({
      ...previous,
      fullName: currentUser.fullName ?? currentUser.full_name ?? '',
      email: currentUser.email ?? '',
      mobile: currentUser.mobile ?? currentUser.mobile_number ?? '',
      preferredLanguage:
        currentUser.preferredLanguage === 'hi'
          ? 'en'
          : currentUser.preferredLanguage ?? lang,
      photo: currentUser.photo ?? previous.photo ?? '',
    }));
  }, [currentUser, lang]);

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto py-20 text-center">
        <p className="text-news-slate">
          Please log in to view your profile.
        </p>

        <button
          onClick={() => navigate({ name: 'login' })}
          className="mt-4 bg-news-red text-white px-5 py-2 rounded font-semibold"
        >
          User Login
        </button>
      </div>
    );
  }

  // --------------------------------------------------
  // SAVE PROFILE THROUGH FASTAPI
  // --------------------------------------------------

  const saveProfile = async () => {
    const fullName = form.fullName.trim();
    const mobile = form.mobile.trim();

    if (fullName.length < 3) {
      showToast('Full name must contain at least 3 characters');
      return;
    }

    if (!/^[0-9]{10,15}$/.test(mobile)) {
      showToast('Enter a valid mobile number');
      return;
    }

    try {
      setSaving(true);

      const response = await updateUserProfile({
        full_name: fullName,
        mobile_number: mobile,
      });

      const updatedProfile = response?.data ?? response;

      // Refresh the authenticated profile in global context.
      if (refreshUserProfile) {
        await refreshUserProfile();
      }

      // Update the local form immediately.
      setForm((previous) => ({
        ...previous,
        fullName:
          updatedProfile?.full_name ?? fullName,
        mobile:
          updatedProfile?.mobile_number ?? mobile,
      }));

      // Apply the selected language globally.
      setLang(form.preferredLanguage);

      setEditing(false);
      showToast('Profile updated successfully');
    } catch (error) {
      console.error('Profile update error:', error);
      showToast(error.message || 'Unable to update profile');
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------------------
  // CHANGE PASSWORD THROUGH FASTAPI
  // --------------------------------------------------

  const changePwd = async () => {
    if (!pwd.current || !pwd.next || !pwd.confirm) {
      showToast('Please fill in all password fields');
      return;
    }

    if (pwd.next.length < 8) {
      showToast('New password must be at least 8 characters');
      return;
    }

    if (pwd.next !== pwd.confirm) {
      showToast('New passwords do not match');
      return;
    }

    if (pwd.current === pwd.next) {
      showToast('New password must be different from current password');
      return;
    }

    try {
      setChangingPassword(true);

      await changePasswordAPI({
        current_password: pwd.current,
        new_password: pwd.next,
        confirm_new_password: pwd.confirm,
      });

      showToast('Password changed successfully');

      setPwd({
        current: '',
        next: '',
        confirm: '',
      });
    } catch (error) {
      console.error('Change password error:', error);
      showToast(error.message || 'Unable to change password');
    } finally {
      setChangingPassword(false);
    }
  };

  // --------------------------------------------------
  // PROFILE PHOTO UPLOAD - FRONTEND PREVIEW ONLY
  // --------------------------------------------------

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size should be less than 5MB');
      return;
    }

    try {
      const imageData = await readFileAsDataURL(file);

      setForm((previous) => ({
        ...previous,
        photo: imageData,
      }));

      showToast('Photo preview updated');
    } catch {
      showToast('Unable to read selected image');
    }
  };

  // --------------------------------------------------
  // CANCEL PROFILE EDITING
  // --------------------------------------------------

  const cancelEditing = () => {
    setForm({
      fullName: currentUser.fullName ?? currentUser.full_name ?? '',
      email: currentUser.email ?? '',
      mobile: currentUser.mobile ?? currentUser.mobile_number ?? '',
      preferredLanguage:
        currentUser.preferredLanguage === 'hi'
          ? 'en'
          : currentUser.preferredLanguage ?? lang,
      photo: currentUser.photo ?? '',
    });

    setEditing(false);
  };

  // --------------------------------------------------
  // NOTIFICATION SETTINGS - FRONTEND DEMO
  // --------------------------------------------------

  const toggleNotification = (key) => {
    setNotifSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const tabs = [
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
    },
    {
      id: 'password',
      label: 'Change Password',
      icon: Lock,
    },
    {
      id: 'notifications',
      label: 'Notification Settings',
      icon: Bell,
    },
  ];

  const notificationOptions = [
    {
      key: 'breaking',
      label: 'Breaking News',
      description: 'Important breaking news alerts',
    },
    {
      key: 'latest',
      label: 'Latest News',
      description: 'Updates about the latest headlines',
    },
    {
      key: 'local',
      label: 'Local News',
      description: 'News and updates from your area',
    },
    {
      key: 'district',
      label: 'District Updates',
      description: 'Important district-level updates',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-6">
      <div className="bg-white rounded-xl shadow-card overflow-hidden">

        {/* PROFILE HEADER */}

        <div className="bg-[#003478] text-white p-5 sm:p-6 flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-white border-2 border-white flex items-center justify-center text-2xl font-bold text-black overflow-hidden shrink-0 shadow-md">
            {form.photo ? (
              <img
                src={form.photo}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <span>
                {form.fullName?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <h1 className="font-headline text-xl sm:text-2xl font-bold truncate">
              {form.fullName}
            </h1>

            <p className="text-sm opacity-80 truncate">
              {form.email}
            </p>

            <span className="inline-block mt-1 text-xs bg-white/15 px-2 py-0.5 rounded">
              Reader Account
            </span>
          </div>

          <button
            onClick={logout}
            className="ml-auto bg-white/10 hover:bg-news-red px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors shrink-0"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>

        {/* TABS */}

        <div className="flex border-b border-news-ash overflow-x-auto">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
                tab === id
                  ? 'border-news-red text-news-red'
                  : 'border-transparent text-news-slate hover:text-news-ink'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        <div className="p-5 sm:p-6">

          {/* PROFILE TAB */}

          {tab === 'profile' && (
            <div className="space-y-5">

              <div className="flex items-center justify-between">
                <h2 className="font-headline text-lg font-bold">
                  Profile Information
                </h2>

                {!editing ? (
                  <button
                    onClick={() => setEditing(true)}
                    className="text-sm text-news-red font-semibold flex items-center gap-1 hover:underline"
                  >
                    <Edit3 size={14} />
                    Edit
                  </button>
                ) : (
                  <div className="flex gap-3">
                    <button
                      onClick={cancelEditing}
                      disabled={saving}
                      className="text-sm text-news-slate flex items-center gap-1 hover:text-black disabled:opacity-50"
                    >
                      <X size={14} />
                      Cancel
                    </button>

                    <button
                      onClick={saveProfile}
                      disabled={saving}
                      className="text-sm text-news-red font-semibold flex items-center gap-1 hover:underline disabled:opacity-50"
                    >
                      <Save size={14} />
                      {saving ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                )}
              </div>

              {/* PHOTO */}

              {editing && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <label className="block text-sm font-semibold mb-2 text-news-ink">
                    Profile Photo
                  </label>

                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-white border border-gray-300 flex items-center justify-center text-black font-bold overflow-hidden">
                      {form.photo ? (
                        <img
                          src={form.photo}
                          alt="Profile preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        form.fullName?.charAt(0)?.toUpperCase() || 'U'
                      )}
                    </div>

                    <label className="inline-flex items-center gap-2 bg-white border border-gray-300 hover:bg-gray-100 px-4 py-2 rounded-lg cursor-pointer text-sm font-medium text-gray-700 transition-colors">
                      <Camera size={16} />
                      Upload Photo

                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePhotoUpload}
                      />
                    </label>
                  </div>

                  <p className="text-xs text-gray-500 mt-2">
                    Photo is currently a local preview. Backend photo upload is not connected yet.
                  </p>
                </div>
              )}

              <Field2
                label="Full Name"
                icon={<User size={16} />}
                value={form.fullName}
                editable={editing}
                onChange={(value) =>
                  setForm((previous) => ({
                    ...previous,
                    fullName: value,
                  }))
                }
              />

              <Field2
                label="Email"
                icon={<Mail size={16} />}
                value={form.email}
                editable={false}
              />

              <Field2
                label="Mobile"
                icon={<Phone size={16} />}
                value={form.mobile}
                editable={editing}
                onChange={(value) =>
                  setForm((previous) => ({
                    ...previous,
                    mobile: value,
                  }))
                }
              />

              {/* LANGUAGE */}

              <div>
                <label className="block text-sm font-semibold text-news-ink mb-2">
                  Preferred Language
                </label>

                <div className="flex items-center gap-2">
                  <Globe size={16} className="text-news-slate shrink-0" />

                  {editing ? (
                    <select
                      value={form.preferredLanguage}
                      onChange={(e) =>
                        setForm((previous) => ({
                          ...previous,
                          preferredLanguage: e.target.value,
                        }))
                      }
                      className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    >
                      <option value="en">English</option>
                      <option value="te">Telugu</option>
                    </select>
                  ) : (
                    <span className="text-sm text-news-ink">
                      {form.preferredLanguage === 'te'
                        ? 'Telugu'
                        : 'English'}
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-400 mt-1">
                  Language selection is currently managed by the frontend.
                </p>
              </div>
            </div>
          )}

          {/* PASSWORD TAB */}

          {tab === 'password' && (
            <div className="space-y-4 max-w-md">
              <h2 className="font-headline text-lg font-bold">
                Change Password
              </h2>

              <p className="text-xs text-gray-600 bg-gray-100 border border-gray-200 rounded-lg px-3 py-3">
                Your password will be securely updated through the MSR NEWS backend.
              </p>

              <PasswordField
                label="Current Password"
                value={pwd.current}
                onChange={(value) =>
                  setPwd((previous) => ({
                    ...previous,
                    current: value,
                  }))
                }
              />

              <PasswordField
                label="New Password"
                value={pwd.next}
                onChange={(value) =>
                  setPwd((previous) => ({
                    ...previous,
                    next: value,
                  }))
                }
              />

              <PasswordField
                label="Confirm New Password"
                value={pwd.confirm}
                onChange={(value) =>
                  setPwd((previous) => ({
                    ...previous,
                    confirm: value,
                  }))
                }
              />

              <button
                onClick={changePwd}
                disabled={changingPassword}
                className="bg-news-red hover:bg-[#00275A] text-white px-5 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 transition-colors disabled:opacity-60"
              >
                <Save size={16} />
                {changingPassword ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}

          {tab === 'notifications' && (
            <div className="space-y-5 max-w-lg">
              <div>
                <h2 className="font-headline text-lg font-bold">
                  Notification Settings
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Manage the news notifications you want to receive.
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-xl px-4">
                {notificationOptions.map((item) => {
                  const enabled = notifSettings[item.key];

                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 py-4 border-b border-gray-200 last:border-b-0"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-800">
                          {item.label}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {item.description}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {enabled ? 'Enabled' : 'Disabled'}
                        </p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        aria-label={`Toggle ${item.label}`}
                        onClick={() => toggleNotification(item.key)}
                        className={`relative w-12 h-6 rounded-full shrink-0 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 ${
                          enabled ? 'bg-gray-600' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 flex items-center justify-center ${
                            enabled ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        >
                          {enabled && (
                            <Check size={11} className="text-gray-600" />
                          )}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs text-gray-400">
                Notification preferences are currently frontend-only.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------
// REUSABLE PROFILE FIELD
// --------------------------------------------------

function Field2({
  label,
  icon,
  value,
  editable,
  onChange,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-news-ink mb-2">
        {label}
      </label>

      <div className="flex items-center gap-2">
        <span className="text-news-slate shrink-0">
          {icon}
        </span>

        {editable ? (
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 min-w-0 px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
        ) : (
          <span className="text-sm text-news-ink break-all">
            {value || '-'}
          </span>
        )}
      </div>
    </div>
  );
}

// --------------------------------------------------
// REUSABLE PASSWORD FIELD
// --------------------------------------------------

function PasswordField({
  label,
  value,
  onChange,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2 text-news-ink">
        {label}
      </label>

      <input
        type="password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="current-password"
        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
      />
    </div>
  );
}
