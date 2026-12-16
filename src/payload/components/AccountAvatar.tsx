'use client';

import { useAuth } from '@payloadcms/ui';

const roleLabel: Record<string, string> = { superadmin: 'Super admin', editor: 'Editor' };

// Top-right account button: name + role next to an initials avatar.
export function AccountAvatar() {
  const { user } = useAuth<{ name?: string | null; email?: string; role?: string }>();
  const name = user?.name?.trim() || user?.email || 'Account';
  const initials =
    name
      .split(/[\s@.]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]!.toUpperCase())
      .join('') || '?';

  return (
    <span className="mform-account">
      <span className="mform-account__text">
        <span className="mform-account__name">{name}</span>
        {user?.role && <span className="mform-account__role">{roleLabel[user.role] ?? user.role}</span>}
      </span>
      <span className="mform-account__avatar" aria-hidden="true">{initials}</span>
    </span>
  );
}
