-- Up Migration
CREATE TABLE orders (
  id uuid PRIMARY KEY DEFAULT uuidv7(),
  idempotency_key TEXT NOT NULL,
  status text NOT NULL check(status IN ('created', 'paid', 'shipped', 'cancelling', 'cancelled')),
  customer_id uuid NOT NULL,
  total_cents INT NOT NULL CHECK(total_cents > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  UNIQUE(customer_id, idempotency_key)
);

CREATE TABLE products (
  id uuid PRIMARY KEY DEFAULT uuidv7(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  price_cents INT NOT NULL CHECK(price_cents > 0)
);

CREATE TABLE order_items (
  order_id uuid NOT NULL REFERENCES orders (id),
  product_id uuid NOT NULL REFERENCES products (id),
  quantity INT NOT NULL CHECK(quantity BETWEEN 1 AND 99),
  unit_price_cents INT NOT NULL CHECK(unit_price_cents > 0),
  
  PRIMARY KEY (order_id, product_id)
);

-- Down Migration
DROP TABLE order_items;
DROP TABLE orders;
DROP TABLE products;