import { createClient } from '@supabase/supabase-js';

// Set these in a .env.local file (see .env.example) or in your host's
// environment variables. The anon key is meant to be public: the row level
// security rules in supabase/schema.sql are what keep each user's data private.
const url = process.env.REACT_APP_SUPABASE_URL;
const anonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const isConfigured = Boolean(url && anonKey);

export const supabase = isConfigured ? createClient(url, anonKey) : null;

/** The fields the app uses from a Supabase user. */
export function toAppUser(user) {
  if (!user) return null;
  const username =
    (user.user_metadata && user.user_metadata.username) ||
    (user.email ? user.email.split('@')[0] : 'Me');
  return { id: user.id, email: user.email, username };
}

/** Supabase errors are objects with a message; keep the UI's old shape. */
export function asError(error) {
  return { message: (error && error.message) || String(error) };
}
