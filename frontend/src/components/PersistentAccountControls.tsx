import React from 'react';
import { AkashAvatar } from './Assets';

interface PersistentAccountControlsProps {
  onOpenProfile: () => void;
}

export const PersistentAccountControls: React.FC<PersistentAccountControlsProps> = ({ onOpenProfile }) => (
  <div className="persistent-account-controls" aria-label="Account controls">
    <button
      id="persistent-profile-avatar-btn"
      type="button"
      className="account-avatar rounded-full transition hover:ring-4 hover:ring-blue-100 focus:outline-none focus:ring-4 focus:ring-blue-100"
      onClick={onOpenProfile}
      aria-label="Open profile and settings"
      title="Profile and settings"
    >
      <AkashAvatar size={48} className="rounded-full ring-2 ring-white shadow-sm" />
    </button>
  </div>
);
