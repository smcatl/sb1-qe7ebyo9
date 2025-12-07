import { supabase } from './supabase';

export const encryption = {
  async encryptValue(value: string): Promise<{ encrypted: string; lastFour: string }> {
    try {
      const { data, error } = await supabase.rpc('encrypt_value', {
        value,
        key_id: process.env.VITE_ENCRYPTION_KEY
      });

      if (error) throw error;

      return {
        encrypted: data,
        lastFour: value.slice(-4)
      };
    } catch (error) {
      console.error('Encryption error:', error);
      throw new Error('Failed to encrypt value');
    }
  },

  async decryptValue(encryptedValue: string): Promise<string> {
    try {
      const { data, error } = await supabase.rpc('decrypt_value', {
        encrypted_value: encryptedValue,
        key_id: process.env.VITE_ENCRYPTION_KEY
      });

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Decryption error:', error);
      throw new Error('Failed to decrypt value');
    }
  }
};