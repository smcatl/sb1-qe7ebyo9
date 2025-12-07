// Add to existing api object in api.ts
import { mpcVaultApi } from './mpcVault';

export const api = {
  // ... existing api methods ...

  vault: {
    sync: async (userId: string, apiKey: string) => {
      return mpcVaultApi.syncToSupabase(apiKey, userId);
    },
    
    startAutoSync: (userId: string, apiKey: string, interval?: number) => {
      return mpcVaultApi.startAutoSync(apiKey, userId, interval);
    }
  }
};