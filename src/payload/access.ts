import type { Access } from 'payload';

// Anyone can read website content; only signed-in admin users can change it.
export const anyone: Access = () => true;
export const signedIn: Access = ({ req }) => Boolean(req.user);
