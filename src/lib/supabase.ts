// import { createClient } from '@supabase/supabase-js';

// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// if (!supabaseUrl || !supabaseAnonKey) {
//   throw new Error('Missing Supabase environment variables');
// }

// export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// export type UserRole = 'farmer' | 'supplier' | 'buyer' | 'transporter' | 'government' | 'admin';

// export interface UserProfile {
//   id: string;
//   user_id: string;
//   role: UserRole;
//   full_name: string;
//   phone: string;
//   location?: string;
//   region?: string;
//   department?: string;
//   commune?: string;
//   ninea?: string;
//   cnib?: string;
//   is_verified: boolean;
//   organization_name?: string;
//   avatar_url?: string;
//   created_at: string;
// }

let mockCurrentUser: { id: string; email: string } | null = null;
let authStateCallbacks: Array<(event: string, session: any) => void> = [];

export const supabase = {
  auth: {
    signInWithPassword: ({ email }: { email: string; password: string }) => {
      mockCurrentUser = {
        id: email,
        email: email,
      };

      const session = {
        access_token: "fake-token",
        user: mockCurrentUser,
      };

      authStateCallbacks.forEach(cb => {
        setTimeout(() => cb("SIGNED_IN", session), 0);
      });

      return Promise.resolve({
        data: { session, user: mockCurrentUser },
        error: null,
      });
    },

    signUp: ({ email }: { email: string; password: string }) => {
      mockCurrentUser = {
        id: email,
        email: email,
      };

      const session = {
        access_token: "fake-token",
        user: mockCurrentUser,
      };

      authStateCallbacks.forEach(cb => {
        setTimeout(() => cb("SIGNED_IN", session), 0);
      });

      return Promise.resolve({
        data: { session, user: mockCurrentUser },
        error: null,
      });
    },

    signOut: () => {
      mockCurrentUser = null;
      authStateCallbacks.forEach(cb => {
        setTimeout(() => cb("SIGNED_OUT", null), 0);
      });
      return Promise.resolve({ error: null });
    },

    getSession: () => {
      if (mockCurrentUser) {
        const session = {
          access_token: "fake-token",
          user: mockCurrentUser,
        };
        return Promise.resolve({
          data: { session },
          error: null,
        });
      }
      return Promise.resolve({
        data: { session: null },
        error: null,
      });
    },

    getUser: () => {
      return Promise.resolve({
        data: { user: mockCurrentUser },
        error: null,
      });
    },

    onAuthStateChange: (callback: any) => {
      authStateCallbacks.push(callback);

      if (mockCurrentUser) {
        const session = {
          access_token: "fake-token",
          user: mockCurrentUser,
        };
        setTimeout(() => callback("INITIAL", session), 0);
      } else {
        setTimeout(() => callback("INITIAL", null), 0);
      }

      const subscription = {
        unsubscribe: () => {
          authStateCallbacks = authStateCallbacks.filter(cb => cb !== callback);
        }
      };

      return { data: { subscription } };
    },
  },

  from: (table: string) => ({
    select: () => ({
      eq: (field: string, value: string) => ({
        maybeSingle: () => {
          if (table === 'user_profiles') {
            const profile = mockUsers.find(u => u.user_id === value);
            return Promise.resolve({
              data: profile || null,
              error: null,
            });
          }
          return Promise.resolve({ data: null, error: null });
        },
      }),
    }),
    insert: () => Promise.resolve({ data: null, error: null }),
  }),
};

// Tes types et données mock existants
export type UserRole = 'farmer' | 'supplier' | 'buyer' | 'transporter' | 'government' | 'admin';

export interface UserProfile {
  id: string;
  user_id: string;
  role: UserRole;
  full_name: string;
  phone: string;
  location?: string;
  region?: string;
  department?: string;
  commune?: string;
  ninea?: string;
  cnib?: string;
  is_verified: boolean;
  organization_name?: string;
  avatar_url?: string;
  created_at: string;
}

export const mockUsers: UserProfile[] = [
  {
    id: '1',
    user_id: 'farmer@test.com',
    role: 'farmer',
    full_name: 'Mamadou Ndiaye (Agriculteur)',
    phone: '770000001',
    location: 'Dakar',
    region: 'Dakar',
    department: 'Pikine',
    commune: 'Thiaroye',
    ninea: '123456',
    cnib: '00112233',
    is_verified: true,
    organization_name: 'Ferme Ndiaye',
    avatar_url: '',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    user_id: 'supplier@test.com',
    role: 'supplier',
    full_name: 'Awa Sow (Fournisseur)',
    phone: '770000002',
    location: 'Thiès',
    region: 'Thiès',
    department: 'Tivaouane',
    commune: 'Mboro',
    ninea: '654321',
    cnib: '44556677',
    is_verified: true,
    organization_name: 'Supplies Awa',
    avatar_url: '',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    user_id: 'buyer@test.com',
    role: 'buyer',
    full_name: 'Ousmane Diop (Acheteur)',
    phone: '770000003',
    location: 'Saint-Louis',
    region: 'Saint-Louis',
    department: 'Dagana',
    commune: 'Richard Toll',
    ninea: '',
    cnib: '88990011',
    is_verified: true,
    organization_name: 'Diop Trading',
    avatar_url: '',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    user_id: 'transporter@test.com',
    role: 'transporter',
    full_name: 'Fatou Bâ (Transporteur)',
    phone: '770000004',
    location: 'Kaolack',
    region: 'Kaolack',
    department: 'Nioro',
    commune: 'Guinguinéo',
    ninea: '',
    cnib: '22334455',
    is_verified: true,
    organization_name: 'Transport Bâ',
    avatar_url: '',
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    user_id: 'government@test.com',
    role: 'government',
    full_name: 'Abdoulaye Fall (Gouvernement)',
    phone: '770000005',
    location: 'Dakar',
    region: 'Dakar',
    department: 'Dakar',
    commune: 'Medina',
    ninea: '',
    cnib: '66778899',
    is_verified: true,
    organization_name: 'Ministère de l\'Agriculture',
    avatar_url: '',
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    user_id: 'admin@test.com',
    role: 'admin',
    full_name: 'Seynabou Kane (Admin)',
    phone: '770000006',
    location: 'Ziguinchor',
    region: 'Ziguinchor',
    department: 'Bignona',
    commune: 'Oussouye',
    ninea: '',
    cnib: '11223344',
    is_verified: true,
    organization_name: 'Admin Platform',
    avatar_url: '',
    created_at: new Date().toISOString(),
  },
];

export function getMockUserByEmail(email: string): UserProfile | undefined {
  return mockUsers.find(u => u.user_id === email);
}
