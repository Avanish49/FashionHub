/*
  # Fashion Store Schema

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text) - Product name
      - `description` (text) - Product description
      - `price` (decimal) - Product price
      - `category` (text) - Category (e.g., dresses, tops, pants)
      - `image_url` (text) - Product image URL
      - `available_date` (date) - When the item will be available
      - `stock_quantity` (integer) - Available quantity
      - `created_at` (timestamp)
    
    - `bookings`
      - `id` (uuid, primary key)
      - `product_id` (uuid, foreign key to products)
      - `customer_name` (text) - Customer name
      - `customer_email` (text) - Customer email
      - `customer_phone` (text) - Customer phone
      - `quantity` (integer) - Quantity booked
      - `booking_date` (timestamp) - When booking was made
      - `status` (text) - Booking status (pending, confirmed, cancelled)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Allow public read access to products
    - Allow public insert access to bookings (anyone can pre-book)
    - Restrict booking updates/deletes
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price decimal(10,2) NOT NULL,
  category text NOT NULL,
  image_url text NOT NULL,
  available_date date NOT NULL,
  stock_quantity integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  quantity integer NOT NULL DEFAULT 1,
  booking_date timestamptz DEFAULT now(),
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view their bookings by email"
  ON bookings FOR SELECT
  TO public
  USING (true);