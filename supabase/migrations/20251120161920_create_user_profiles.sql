-- Create user profiles table
-- 
-- 1. New Tables
--    - user_profiles: Stores extended user information
--      - id: uuid primary key
--      - user_id: uuid foreign key to auth.users
--      - role: user role type
--      - full_name: user's full name
--      - phone: phone number
--      - region: user's region in Senegal
--      - organization_name: optional organization name
--      - is_verified: verification status
--      - created_at: timestamp
--
-- 2. Security
--    - Enable RLS on user_profiles table
--    - Users can read their own profile
--    - Users can update their own profile
--    - Authenticated users can read other profiles (for marketplace)

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('farmer', 'supplier', 'buyer', 'transporter', 'government', 'admin')),
  full_name text NOT NULL,
  phone text NOT NULL,
  location text,
  region text,
  department text,
  commune text,
  ninea text,
  cnib text,
  is_verified boolean DEFAULT false,
  organization_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Authenticated users can read all profiles"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS user_profiles_user_id_idx ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS user_profiles_role_idx ON user_profiles(role);
CREATE INDEX IF NOT EXISTS user_profiles_region_idx ON user_profiles(region);
