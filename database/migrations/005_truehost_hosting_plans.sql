-- Truehost hosting plans: real plans and prices from truehost.co.ke (December 2026).
-- Usage: mysql -u USER -p admin_topazdigital < database/migrations/005_truehost_hosting_plans.sql

ALTER TABLE hosting_plans
  ADD COLUMN category VARCHAR(30) DEFAULT 'shared' AFTER name,
  ADD COLUMN yearly_price DECIMAL(10,2) DEFAULT 0 AFTER price;

DELETE FROM hosting_plans WHERE slug IN ('starter','business','premium','vps');

INSERT INTO hosting_plans (slug,name,category,price,yearly_price,period,storage,bandwidth,features,popular,sort_order) VALUES
('webhosting-starter','WebHosting Starter','shared',500,2500,'month','30 GB SSD','Unlimited bandwidth',JSON_ARRAY('Hosts 10 websites','~25,000 visits monthly','30 GB SSD storage','Free daily backups','Free SSL certificate','cPanel & 1-click WordPress'),0,1),
('webhosting-pro','WebHosting Pro','shared',840,5250,'month','50 GB SSD','Unlimited bandwidth',JSON_ARRAY('Hosts 30 websites','~50,000 visits monthly','50 GB SSD storage','Free daily backups','Free SSL certificate','cPanel & 1-click WordPress'),1,2),
('webhosting-unlimited','WebHosting Unlimited','shared',3480,21750,'month','Unmetered SSD','Unlimited bandwidth',JSON_ARRAY('Unlimited websites','Unmetered SSD storage','Automatic backups','Free SSL certificate','cPanel & 1-click WordPress'),0,3),
('cloud-vps-elite','Cloud VPS Elite','vps',617,7027,'month','25 GB NVMe SSD','1 TB transfer',JSON_ARRAY('1 vCPU core','1 GB RAM','Europe / USA data centre','Root access (unmanaged)','Linux operating system'),0,4),
('cloud-vps-1','Cloud VPS 1','vps',877,9977,'month','50 GB SSD','1 TB transfer',JSON_ARRAY('1 vCPU core','2 GB RAM','Europe / USA data centre','Root access (unmanaged)','Linux operating system'),0,5),
('cloud-vps-2','Cloud VPS 2','vps',1557,17577,'month','100 GB SSD','10 TB transfer',JSON_ARRAY('2 vCPU cores','4 GB RAM','Europe / USA data centre','Root access (unmanaged)','Linux operating system'),0,6),
('cloud-vps-3','Cloud VPS 3','vps',3867,43157,'month','200 GB SSD','25 TB transfer',JSON_ARRAY('4 vCPU cores','8 GB RAM','Europe / USA data centre','Root access (unmanaged)','Linux operating system'),0,7),
('cloud-starter','Cloud Starter','managed',1120,11760,'month','50 GB SSD','1 TB transfer',JSON_ARRAY('1 vCPU core','2 GB RAM','Europe / USA data centre','Managed cloud - we run the server','Unlimited websites & emails','Dedicated IP','Custom control panel'),0,8),
('cloud-pro','Cloud Pro','managed',2240,23520,'month','100 GB SSD','10 TB transfer',JSON_ARRAY('2 vCPU cores','4 GB RAM','Europe / USA data centre','Managed cloud - we run the server','Unlimited websites & emails','Dedicated IP','Custom control panel'),0,9),
('cloud-business','Cloud Business','managed',5040,57120,'month','200 GB SSD','25 TB transfer',JSON_ARRAY('4 vCPU cores','8 GB RAM','Europe / USA data centre','Managed cloud - we run the server','Unlimited websites & emails','Dedicated IP','Custom control panel'),0,10),
('kenya-cloud-vps-1','Kenya Cloud VPS 1','kenya',1400,16800,'month','25 GB SSD','1 TB transfer',JSON_ARRAY('1 vCPU core','1 GB RAM','Nairobi, Kenya data centre','Root access (unmanaged)','Linux operating system'),0,11),
('kenya-cloud-vps-2','Kenya Cloud VPS 2','kenya',2800,33600,'month','50 GB SSD','2 TB transfer',JSON_ARRAY('1 vCPU core','2 GB RAM','Nairobi, Kenya data centre','Root access (unmanaged)','Linux operating system'),0,12),
('kenya-cloud-vps-3','Kenya Cloud VPS 3','kenya',5600,67200,'month','100 GB SSD','6 TB transfer',JSON_ARRAY('2 vCPU cores','4 GB RAM','Nairobi, Kenya data centre','Root access (unmanaged)','Linux operating system'),0,13);

-- WHM package map example (set in server/.env when reseller hosting is active):
-- WHM_PLAN_MAP={"webhosting-starter":"starter","webhosting-pro":"business","webhosting-unlimited":"unlimited"}
