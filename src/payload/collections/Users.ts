import type { Access, CollectionConfig, FieldAccess } from 'payload';
import { APIError } from 'payload';

type Role = 'superadmin' | 'editor';
const roleOf = (user: unknown): Role | undefined => (user as { role?: Role } | null)?.role;

const isSuperAdmin: Access = ({ req }) => roleOf(req.user) === 'superadmin';
const isSuperAdminField: FieldAccess = ({ req }) => roleOf(req.user) === 'superadmin';
// Super admins see everyone; editors only see their own account.
const superAdminOrSelf: Access = ({ req }) => {
  if (!req.user) return false;
  if (roleOf(req.user) === 'superadmin') return true;
  return { id: { equals: req.user.id } };
};

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Admin user', plural: 'Admin users' },
  auth: true,
  access: {
    read: superAdminOrSelf,
    create: isSuperAdmin,
    update: superAdminOrSelf,
    delete: isSuperAdmin,
  },
  admin: {
    hideAPIURL: true,
    pagination: { defaultLimit: 50 },
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Admin',
    description: 'Super admins can manage everything, including admin users. Editors can edit website content and enquiries.',
  },
  hooks: {
    beforeOperation: [
      ({ operation, req, context }) => {
        // No public sign-up: the "create first user" screen and API are blocked.
        // Admin users are created by a signed-in super admin, or by
        // `pnpm admin:create` (which sets context.allowAdminCreate).
        if (operation === 'create' && !req.user && !context?.allowAdminCreate) {
          throw new APIError('Admin accounts can only be created by a super admin.', 403);
        }
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Super admin', value: 'superadmin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: { create: isSuperAdminField, update: isSuperAdminField },
      admin: { position: 'sidebar', description: 'Only super admins can change roles.' },
    },
  ],
};
