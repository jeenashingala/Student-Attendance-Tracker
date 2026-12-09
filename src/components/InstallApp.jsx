
import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

export default function InstallApp({ show }) {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const handleBeforeInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;

    installPrompt.prompt();

    const choice = await installPrompt.userChoice;

    if (choice.outcome === 'accepted') {
      console.log('Application installation accepted!');
    }

    setInstallPrompt(null);
  };

  if (!show || isInstalled || !installPrompt) {
    return null;
  }

  return (
    <button
      onClick={handleInstall}
      className="install-app-btn"
    >
      <Download size={19} strokeWidth={2.5} />
      <span>Install</span>
    </button>
  );
}
