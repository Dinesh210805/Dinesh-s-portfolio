import { useEffect } from 'react';
import { PROFILE_IMAGE } from '../constants/profile';

// Sets the tab icon to the C mark; iOS home-screen icon stays the portrait
export const useDynamicFavicon = () => {
  useEffect(() => {
    // Remove any existing favicon links
    const existingLinks = document.querySelectorAll("link[rel*='icon']");
    existingLinks.forEach(link => link.remove());

    // Create new favicon link
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.href = '/c-mark.svg'; // the C mark (components/ui/c-mark.tsx)
    document.head.appendChild(link);

    // Also set apple-touch-icon for iOS
    const appleLink = document.createElement('link');
    appleLink.rel = 'apple-touch-icon';
    appleLink.href = PROFILE_IMAGE;
    document.head.appendChild(appleLink);

    return () => {
      link.remove();
      appleLink.remove();
    };
  }, []);
};

export default useDynamicFavicon;
