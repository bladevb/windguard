/**
 * Branding Component
 * Shows "Powered by Windguard" badge for Free and Pro tiers
 * Hidden for Enterprise tier (showBranding: false)
 */

import { useLicense } from '../license';
import './Branding.css';

export function Branding() {
  const { license } = useLicense();

  // Don't show branding for Enterprise or if explicitly disabled
  if (!license?.showBranding) return null;

  return (
    <div className="branding">
      <span>Powered by </span>
      <a href="https://windguard.app" target="_blank" rel="noopener noreferrer">
        Windguard
      </a>
    </div>
  );
}
