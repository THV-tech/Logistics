-- Insert sample trucks
insert into public.trucks (plate_number, model, capacity, status) values
  ('ABC-1234', 'Isuzu Elf', 3000, 'available'),
  ('DEF-5678', 'Mitsubishi Fuso', 5000, 'available'),
  ('GHI-9012', 'Hino Ranger', 8000, 'available'),
  ('JKL-3456', 'UD Trucks', 10000, 'maintenance')
on conflict (plate_number) do nothing;

-- Insert sample drivers
insert into public.drivers (full_name, phone, license_number, status) values
  ('John Doe', '+1234567890', 'DL-001-2024', 'available'),
  ('Jane Smith', '+1234567891', 'DL-002-2024', 'available'),
  ('Mike Johnson', '+1234567892', 'DL-003-2024', 'on_trip'),
  ('Sarah Williams', '+1234567893', 'DL-004-2024', 'available')
on conflict (license_number) do nothing;
