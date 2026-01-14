
import React, { useState, useEffect } from 'react';
import { AppState } from '../types';

interface ProfileProps {
  state: AppState;
}

const Profile: React.FC<ProfileProps> = ({ state }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert("To install: Tap your browser's menu (3 dots or share icon) and look for 'Add to Home Screen'. If you see 'AI Studio' being installed, make sure you are viewing the APP URL, not the editor!");
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <header className="flex flex-col items-center py-6 border-b-2 border-gray-100">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-5xl mb-4 border-4 border-white shadow-sm">
          👤
        </div>
        <h1 className="text-2xl font-bold text-gray-800">{state.userName}</h1>
        <p className="text-gray-400 font-medium">Joined Recently • Level 1 Explorer</p>
      </header>

      <section className="bg-white rounded-3xl border-2 border-gray-100 duo-shadow overflow-hidden">
        <div className="p-4 bg-gray-50 border-b-2 border-gray-100">
          <h3 className="font-bold text-gray-700">App Installation</h3>
        </div>
        <div className="p-4 space-y-4">
          <p className="text-sm text-gray-600">
            Install <strong>HabitQuest</strong> to your home screen to get full-screen access and daily reminders.
          </p>
          
          <button 
            onClick={handleInstallClick}
            className="w-full bg-[#1CB0F6] hover:bg-[#1899D6] text-white font-bold py-3 rounded-2xl duo-button-shadow transition-all flex items-center justify-center gap-2"
          >
            <span>📲</span> {deferredPrompt ? 'INSTALL NOW' : 'HOW TO INSTALL'}
          </button>

          {!deferredPrompt && (
            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 space-y-2">
              <p className="text-xs font-bold text-blue-700 uppercase">Pro Tip:</p>
              <p className="text-xs text-blue-600 leading-relaxed">
                If "Add to Home Screen" installs <strong>AI Studio</strong>, you are currently in "Edit Mode". 
                Click the <strong>"Open in New Tab"</strong> or <strong>"Pop Out"</strong> icon in your developer tools first, then install from that new window!
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="font-bold text-gray-700 px-2">Settings</h3>
        <div className="bg-white rounded-3xl border-2 border-gray-100 duo-shadow divide-y-2 divide-gray-100">
          <SettingItem icon="🔔" label="Daily Reminders" value="On" />
          <SettingItem icon="🌙" label="Dark Mode" value="Auto" />
          <SettingItem icon="🔊" label="Sound Effects" value="On" />
          <SettingItem icon="🛡️" label="Privacy Policy" />
        </div>
      </section>

      <button className="w-full text-red-500 font-bold py-4">LOG OUT</button>
    </div>
  );
};

const SettingItem: React.FC<{ icon: string, label: string, value?: string }> = ({ icon, label, value }) => (
  <div className="flex items-center justify-between p-4 active:bg-gray-50 cursor-pointer">
    <div className="flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <span className="font-bold text-gray-700">{label}</span>
    </div>
    {value && <span className="text-gray-400 font-bold">{value}</span>}
  </div>
);

export default Profile;
