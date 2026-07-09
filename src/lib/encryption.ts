import { supabase } from './supabase';

// Encryption is delegated to server-side Supabase RPCs.
// The key is chosen server-side (Supabase Vault / pg_settings) — never
// passed from the client. Auth is enforced by RLS on the RPCs themselves.
// The corresponding SQL migration must drop the client-supplied `key_id`
// parameter and read the key from a server-only source.
export const encryption = {
  async encryptValue(value: string): Promise<{ encrypted: string; lastFour: string }> {
    const { data, error } = await supabase.rpc('encrypt_value', { value });
    if (error) throw new Error(`Encryption failed: ${error.message}`);
    return { encrypted: data, lastFour: value.slice(-4) };
  },

  async decryptValue(encryptedValue: string): Promise<string> {
    const { data, error } = await supabase.rpc('decrypt_value', {
      encrypted_value: encryptedValue,
    });
    if (error) throw new Error(`Decryption failed: ${error.message}`);
    return data;
  },
};
