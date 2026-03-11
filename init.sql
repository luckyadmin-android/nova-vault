-- NOVA Vault Initial Schema

CREATE TABLE IF NOT EXISTS inventory (
  id SERIAL PRIMARY KEY,
  item_code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  quantity INTEGER DEFAULT 0,
  unit_price INTEGER NOT NULL,
  supplier VARCHAR(255),
  status VARCHAR(20) DEFAULT 'in_stock', -- in_stock, low_stock, out_of_stock
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed some luxury inventory items
INSERT INTO inventory (item_code, name, category, quantity, unit_price, supplier) VALUES
('NV-BW-001', 'Bút ký Parker Duofold', 'Bút viết', 15, 8500000, 'Parker Official'),
('NV-BW-002', 'Bút máy Montblanc Meisterstück', 'Bút viết', 5, 22000000, 'Montblanc Global'),
('NV-NB-001', 'Sổ tay Moleskine Leather Custom', 'Văn phòng phẩm', 50, 1250000, 'Moleskine VN'),
('NV-NB-002', 'Sổ tay bìa da cá sấu NOVA', 'Văn phòng phẩm', 10, 4500000, 'NOVA Artisans')
ON CONFLICT DO NOTHING;
