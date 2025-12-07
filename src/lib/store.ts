import { supabase } from './supabase';

export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  description: string;
  image_url: string;
  specs: Record<string, any>;
  deployment: Record<string, any>;
  in_the_box: string[];
  build_features: Record<string, any>;
  product_url: string;
  type: 'router' | 'switch' | 'access_point';
  featured?: boolean;
  featured_order?: number;
}

export const storeApi = {
  async getProducts(options: {
    type?: 'router' | 'switch' | 'access_point';
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    specs?: Record<string, any>;
  } = {}) {
    try {
      let query = supabase
        .from('products')
        .select('*')
        .order('featured_order', { ascending: true, nullsLast: true });

      // Apply filters
      if (options.type) {
        query = query.eq('type', options.type);
      }

      if (options.search) {
        query = query.ilike('name', `%${options.search}%`);
      }

      if (options.minPrice !== undefined) {
        query = query.gte('price', options.minPrice);
      }

      if (options.maxPrice !== undefined) {
        query = query.lte('price', options.maxPrice);
      }

      // Filter by specs if provided
      if (options.specs) {
        Object.entries(options.specs).forEach(([key, value]) => {
          query = query.contains('specs', { [key]: value });
        });
      }

      const { data, error } = await query;

      if (error) throw error;

      return data as Product[];
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  async getFeaturedProducts() {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('featured', true)
        .order('featured_order', { ascending: true });

      if (error) throw error;

      // Group by type
      const featured = {
        router: data.find(p => p.type === 'router'),
        switch: data.find(p => p.type === 'switch'),
        access_point: data.find(p => p.type === 'access_point')
      };

      return featured;
    } catch (error) {
      console.error('Error fetching featured products:', error);
      throw error;
    }
  },

  async getRecommendedProducts(type?: string, limit = 4) {
    try {
      let query = supabase
        .from('products')
        .select('*')
        .limit(limit);

      if (type) {
        query = query.eq('type', type);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data as Product[];
    } catch (error) {
      console.error('Error fetching recommended products:', error);
      throw error;
    }
  },

  async getProductSpecs(type: string) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('specs')
        .eq('type', type);

      if (error) throw error;

      // Combine all unique spec keys
      const specs = new Set<string>();
      data.forEach(product => {
        Object.keys(product.specs || {}).forEach(key => specs.add(key));
      });

      return Array.from(specs);
    } catch (error) {
      console.error('Error fetching product specs:', error);
      throw error;
    }
  },

  subscribeToProducts(callback: (products: Product[]) => void) {
    const subscription = supabase
      .channel('products_channel')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'products'
        },
        async () => {
          // Fetch updated products
          const { data } = await supabase
            .from('products')
            .select('*')
            .order('featured_order', { ascending: true, nullsLast: true });
          
          if (data) {
            callback(data as Product[]);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }
};