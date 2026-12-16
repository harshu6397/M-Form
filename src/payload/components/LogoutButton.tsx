'use client';

import { useConfig } from '@payloadcms/ui';
import { LogOut } from 'lucide-react';

// Sidebar logout button with a visible "Logout" label.
export function LogoutButton() {
  const { config } = useConfig();
  const href = `${config.routes.admin}${config.admin.routes.logout}`;
  return (
    <a href={href} className="mform-logout">
      <LogOut size={18} aria-hidden="true" />
      <span>Logout</span>
    </a>
  );
}
