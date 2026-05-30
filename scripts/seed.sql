-- Zoogel Database Seed
-- Run: docker exec -i zoogel_postgres psql -U zoogel -d zoogel < scripts/seed.sql

-- ── Businesses ──────────────────────────────────────────────────────────────
INSERT INTO businesses (id, "createdAt", "updatedAt", name, description, industry, location, website, email, phone, rating, employees, founded, "isVerified", "isActive") VALUES
(gen_random_uuid(), NOW(), NOW(), 'Tata Consultancy Services', 'Global IT services, consulting and business solutions company.', 'Technology', 'Mumbai, India', 'https://tcs.com', 'info@tcs.com', '+91-22-6778-9999', 4.3, '500000+', 1968, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Infosys', 'Digital services and consulting leader across 56 countries.', 'Technology', 'Bengaluru, India', 'https://infosys.com', 'info@infosys.com', '+91-80-2852-0261', 4.2, '300000+', 1981, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Wipro', 'Technology, BPS and consulting services worldwide.', 'Technology', 'Bengaluru, India', 'https://wipro.com', 'info@wipro.com', '+91-80-2844-0011', 4.1, '250000+', 1945, true, true),
(gen_random_uuid(), NOW(), NOW(), 'HCL Technologies', 'Next-gen technology services and digital transformation.', 'Technology', 'Noida, India', 'https://hcltech.com', 'contact@hcltech.com', '+91-120-676-4000', 4.0, '220000+', 1976, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Tech Mahindra', 'IT solutions for telecom, enterprise, and digital transformation.', 'Technology', 'Pune, India', 'https://techmahindra.com', 'info@techmahindra.com', '+91-20-6601-8100', 3.9, '150000+', 1986, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Reliance Jio', 'India''s largest telecom and digital services provider.', 'Telecommunications', 'Mumbai, India', 'https://jio.com', 'care@jio.com', '1800-8899-999', 4.4, '50000+', 2016, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Flipkart', 'India''s leading e-commerce marketplace.', 'E-Commerce', 'Bengaluru, India', 'https://flipkart.com', 'support@flipkart.com', '1800-208-9898', 4.0, '50000+', 2007, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Paytm', 'Digital payments and financial services super-app.', 'Finance', 'Noida, India', 'https://paytm.com', 'care@paytm.com', '0120-4456-456', 3.8, '10000+', 2010, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Zomato', 'Online food delivery and restaurant discovery platform.', 'Food Tech', 'Gurugram, India', 'https://zomato.com', 'support@zomato.com', '1800-120-3332', 4.1, '5000+', 2008, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Ola Cabs', 'Ride-hailing and mobility platform across India.', 'Transportation', 'Bengaluru, India', 'https://olacabs.com', 'support@olacabs.com', '1800-500-0500', 3.7, '20000+', 2010, true, true),
(gen_random_uuid(), NOW(), NOW(), 'HDFC Bank', 'India''s largest private sector bank.', 'Finance', 'Mumbai, India', 'https://hdfcbank.com', 'support@hdfcbank.com', '1800-202-6161', 4.5, '150000+', 1994, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Byju''s', 'EdTech platform revolutionizing K-12 and competitive exam learning.', 'EdTech', 'Bengaluru, India', 'https://byjus.com', 'support@byjus.com', '1800-102-2117', 3.5, '50000+', 2011, true, true),
(gen_random_uuid(), NOW(), NOW(), 'MakeMyTrip', 'Online travel booking for flights, hotels and holidays.', 'Travel', 'Gurugram, India', 'https://makemytrip.com', 'care@makemytrip.com', '1800-209-4040', 3.9, '5000+', 2000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Swiggy', 'On-demand food, grocery, and quick commerce delivery.', 'Food Tech', 'Bengaluru, India', 'https://swiggy.com', 'support@swiggy.com', '080-6746-6789', 4.2, '8000+', 2014, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Nykaa', 'Beauty, fashion and wellness e-commerce platform.', 'E-Commerce', 'Mumbai, India', 'https://nykaa.com', 'customercare@nykaa.com', '1800-267-8553', 4.1, '3500+', 2012, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Razorpay', 'Full-stack financial services platform for businesses.', 'Finance', 'Bengaluru, India', 'https://razorpay.com', 'support@razorpay.com', '1800-123-1272', 4.4, '3000+', 2014, true, true),
(gen_random_uuid(), NOW(), NOW(), 'PhonePe', 'UPI-based digital payments and financial services.', 'Finance', 'Bengaluru, India', 'https://phonepe.com', 'support@phonepe.com', '080-6872-7374', 4.3, '5000+', 2015, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Dream11', 'India''s biggest fantasy sports platform.', 'Gaming', 'Mumbai, India', 'https://dream11.com', 'support@dream11.com', '022-6191-1111', 4.0, '1500+', 2008, true, true),
(gen_random_uuid(), NOW(), NOW(), 'CRED', 'Premium members'' club for credit card bill payments and rewards.', 'Finance', 'Bengaluru, India', 'https://cred.club', 'support@cred.club', NULL, 4.2, '1000+', 2018, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Meesho', 'Social commerce platform empowering small businesses.', 'E-Commerce', 'Bengaluru, India', 'https://meesho.com', 'help@meesho.com', '1800-120-0555', 3.8, '4000+', 2015, true, true);

-- ── Startups ─────────────────────────────────────────────────────────────────
INSERT INTO startups (id, "createdAt", "updatedAt", name, description, sector, stage, funding, location, website, founded, "teamSize", "isVerified", "isActive") VALUES
(gen_random_uuid(), NOW(), NOW(), 'Zepto', '10-minute grocery delivery with dark store model across Indian cities.', 'Quick Commerce', 'Series D', '$665M', 'Mumbai, India', 'https://zeptonow.com', 2021, 3000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Slice', 'Credit card and UPI payments app targeting millennials.', 'FinTech', 'Series B', '$220M', 'Bengaluru, India', 'https://sliceit.com', 2016, 1200, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Groww', 'Commission-free investing in stocks, mutual funds and ETFs.', 'FinTech', 'Series F', '$1B', 'Bengaluru, India', 'https://groww.in', 2016, 3000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'CoinSwitch', 'India''s largest crypto investment platform.', 'FinTech', 'Series C', '$260M', 'Bengaluru, India', 'https://coinswitch.co', 2017, 500, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Darwinbox', 'Cloud-based HR tech platform for enterprises in Asia.', 'HRTech', 'Series D', '$140M', 'Hyderabad, India', 'https://darwinbox.com', 2015, 1000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Unacademy', 'Online learning platform for competitive exams and upskilling.', 'EdTech', 'Series J', '$440M', 'Bengaluru, India', 'https://unacademy.com', 2015, 5000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Classplus', 'SaaS platform for coaching institutes to go digital.', 'EdTech', 'Series D', '$170M', 'Noida, India', 'https://classplusapp.com', 2018, 1000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'HealthifyMe', 'AI-powered nutrition and fitness tracking app.', 'HealthTech', 'Series C', '$75M', 'Bengaluru, India', 'https://healthifyme.com', 2012, 600, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Pristyn Care', 'Tech-enabled surgical care network across India.', 'HealthTech', 'Series E', '$130M', 'Gurugram, India', 'https://pristyncare.com', 2018, 3000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Porter', 'Intra-city logistics platform for businesses and individuals.', 'Logistics', 'Series D', '$200M', 'Bengaluru, India', 'https://porter.in', 2014, 1500, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Shiprocket', 'E-commerce shipping and logistics aggregator.', 'Logistics', 'Series E', '$185M', 'New Delhi, India', 'https://shiprocket.in', 2012, 1200, true, true),
(gen_random_uuid(), NOW(), NOW(), 'BrowserStack', 'Cloud web and mobile testing platform for developers.', 'DevTools', 'Series B', '$200M', 'Mumbai, India', 'https://browserstack.com', 2011, 1500, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Postman', 'API platform for building and using APIs.', 'Developer Tools', 'Series D', '$433M', 'San Francisco, USA', 'https://postman.com', 2014, 800, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Hasura', 'Instant GraphQL APIs on databases and microservices.', 'Developer Tools', 'Series C', '$100M', 'San Francisco, USA', 'https://hasura.io', 2018, 200, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Setu', 'API infrastructure for financial services in India.', 'FinTech', 'Series B', '$30M', 'Bengaluru, India', 'https://setu.co', 2018, 200, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Licious', 'Premium fresh meat and seafood delivery platform.', 'FoodTech', 'Series G', '$235M', 'Bengaluru, India', 'https://licious.in', 2015, 3000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'MoEngage', 'Insights-led customer engagement platform for brands.', 'MarTech', 'Series E', '$225M', 'Bengaluru, India', 'https://moengage.com', 2014, 1000, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Lepide', 'Data security and compliance platform for enterprises.', 'Cybersecurity', 'Series A', '$10M', 'New Delhi, India', 'https://lepide.com', 2013, 200, false, true),
(gen_random_uuid(), NOW(), NOW(), 'Atomicwork', 'Modern IT service management powered by AI.', 'AI/SaaS', 'Seed', '$12M', 'Chennai, India', 'https://atomicwork.com', 2022, 80, false, true),
(gen_random_uuid(), NOW(), NOW(), 'Sarvam AI', 'Generative AI platform built for Indian languages and use cases.', 'AI/ML', 'Series A', '$41M', 'Bengaluru, India', 'https://sarvam.ai', 2023, 100, true, true);

-- ── Software ─────────────────────────────────────────────────────────────────
INSERT INTO software (id, "createdAt", "updatedAt", name, description, category, type, rating, downloads, website, github, "isVerified", "isActive") VALUES
(gen_random_uuid(), NOW(), NOW(), 'VS Code', 'Lightweight but powerful source code editor by Microsoft.', 'Developer Tools', 'Open Source', 4.9, '100M+', 'https://code.visualstudio.com', 'https://github.com/microsoft/vscode', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Figma', 'Collaborative interface design tool for teams.', 'Design', 'Freemium', 4.8, '10M+', 'https://figma.com', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Postman', 'API platform for designing, testing and documenting APIs.', 'Developer Tools', 'Freemium', 4.7, '25M+', 'https://postman.com', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Docker', 'Platform for building, shipping and running containerized apps.', 'DevOps', 'Open Source', 4.8, '50M+', 'https://docker.com', 'https://github.com/moby/moby', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Notion', 'All-in-one workspace for notes, docs, and project management.', 'Productivity', 'Freemium', 4.7, '20M+', 'https://notion.so', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Slack', 'Business communication platform for teams.', 'Communication', 'Freemium', 4.5, '30M+', 'https://slack.com', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'GitHub', 'Code hosting and collaboration platform for developers.', 'Developer Tools', 'Freemium', 4.9, '100M+', 'https://github.com', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Vercel', 'Frontend cloud platform for deploying modern web apps.', 'DevOps', 'Freemium', 4.7, '5M+', 'https://vercel.com', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Supabase', 'Open source Firebase alternative with PostgreSQL.', 'Database', 'Open Source', 4.8, '3M+', 'https://supabase.com', 'https://github.com/supabase/supabase', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Prisma', 'Next-generation ORM for Node.js and TypeScript.', 'Database', 'Open Source', 4.6, '2M+', 'https://prisma.io', 'https://github.com/prisma/prisma', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Tailwind CSS', 'Utility-first CSS framework for rapid UI development.', 'Developer Tools', 'Open Source', 4.9, '10M+', 'https://tailwindcss.com', 'https://github.com/tailwindlabs/tailwindcss', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Linear', 'Modern project management tool for software teams.', 'Productivity', 'SaaS', 4.7, '500K+', 'https://linear.app', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Grafana', 'Open-source analytics and monitoring platform.', 'Analytics', 'Open Source', 4.7, '10M+', 'https://grafana.com', 'https://github.com/grafana/grafana', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Redis', 'In-memory data structure store used as cache and message broker.', 'Database', 'Open Source', 4.8, '50M+', 'https://redis.io', 'https://github.com/redis/redis', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Kubernetes', 'Open-source system for automating containerized application deployment.', 'DevOps', 'Open Source', 4.7, '20M+', 'https://kubernetes.io', 'https://github.com/kubernetes/kubernetes', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Loom', 'Async video messaging for work — record, share, review.', 'Communication', 'Freemium', 4.5, '10M+', 'https://loom.com', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Cloudflare', 'Web performance and security platform for any website.', 'Security', 'Freemium', 4.8, '5M+', 'https://cloudflare.com', NULL, true, true),
(gen_random_uuid(), NOW(), NOW(), 'Sentry', 'Application monitoring and error tracking platform.', 'Developer Tools', 'Open Source', 4.6, '4M+', 'https://sentry.io', 'https://github.com/getsentry/sentry', true, true),
(gen_random_uuid(), NOW(), NOW(), 'n8n', 'Open-source workflow automation tool.', 'Productivity', 'Open Source', 4.5, '1M+', 'https://n8n.io', 'https://github.com/n8n-io/n8n', true, true),
(gen_random_uuid(), NOW(), NOW(), 'Ollama', 'Run large language models locally on your machine.', 'AI/ML', 'Open Source', 4.8, '2M+', 'https://ollama.ai', 'https://github.com/ollama/ollama', true, true);

-- ── Jobs ─────────────────────────────────────────────────────────────────────
INSERT INTO jobs (id, "createdAt", "updatedAt", title, company, location, type, domain, salary, description, "isActive") VALUES
(gen_random_uuid(), NOW(), NOW(), 'Senior Full-Stack Engineer', 'Razorpay', 'Bengaluru (Hybrid)', 'Full-time', 'Engineering', '₹30-55 LPA', 'Build and scale payment infrastructure serving millions of transactions daily.', true),
(gen_random_uuid(), NOW(), NOW(), 'AI/ML Engineer', 'Sarvam AI', 'Bengaluru', 'Full-time', 'Engineering', '₹25-50 LPA', 'Build LLMs and AI systems optimized for Indian languages and use cases.', true),
(gen_random_uuid(), NOW(), NOW(), 'Product Manager', 'Groww', 'Bengaluru', 'Full-time', 'Product', '₹25-40 LPA', 'Define and ship product experiences for millions of retail investors.', true),
(gen_random_uuid(), NOW(), NOW(), 'DevOps Engineer', 'Zepto', 'Mumbai (Remote)', 'Remote', 'Engineering', '₹18-32 LPA', 'Manage Kubernetes clusters and CI/CD pipelines for 10-minute delivery infra.', true),
(gen_random_uuid(), NOW(), NOW(), 'UX Designer', 'CRED', 'Bengaluru', 'Full-time', 'Design', '₹20-35 LPA', 'Design premium experiences for India''s most discerning credit card users.', true),
(gen_random_uuid(), NOW(), NOW(), 'Backend Engineer (Go)', 'BrowserStack', 'Mumbai', 'Full-time', 'Engineering', '₹22-40 LPA', 'Build high-performance APIs powering cloud browser testing infrastructure.', true),
(gen_random_uuid(), NOW(), NOW(), 'Data Scientist', 'HealthifyMe', 'Bengaluru (Remote)', 'Remote', 'Engineering', '₹18-30 LPA', 'Analyze nutrition and fitness data to build AI-powered health recommendations.', true),
(gen_random_uuid(), NOW(), NOW(), 'Frontend Engineer (React)', 'Postman', 'Bengaluru', 'Full-time', 'Engineering', '₹20-38 LPA', 'Build the developer-facing UI for the world''s most popular API platform.', true),
(gen_random_uuid(), NOW(), NOW(), 'Growth Marketing Manager', 'Meesho', 'Bengaluru', 'Full-time', 'Marketing', '₹15-25 LPA', 'Drive user acquisition and retention across Tier 2 and 3 India.', true),
(gen_random_uuid(), NOW(), NOW(), 'iOS Developer', 'PhonePe', 'Bengaluru', 'Full-time', 'Engineering', '₹22-38 LPA', 'Build native iOS features for India''s UPI payments super-app.', true),
(gen_random_uuid(), NOW(), NOW(), 'Cloud Architect', 'TCS', 'Hyderabad', 'Full-time', 'Engineering', '₹25-45 LPA', 'Design cloud-native architectures for Fortune 500 clients.', true),
(gen_random_uuid(), NOW(), NOW(), 'Cybersecurity Analyst', 'Wipro', 'Chennai', 'Full-time', 'Engineering', '₹12-20 LPA', 'Monitor and respond to security incidents across enterprise networks.', true),
(gen_random_uuid(), NOW(), NOW(), 'Business Analyst', 'Infosys', 'Pune', 'Full-time', 'Business', '₹10-18 LPA', 'Bridge business requirements with technology solutions for global clients.', true),
(gen_random_uuid(), NOW(), NOW(), 'SDE Intern', 'Flipkart', 'Bengaluru', 'Internship', 'Engineering', '₹60-80K/month', 'Work on scalable e-commerce systems handling millions of daily transactions.', true),
(gen_random_uuid(), NOW(), NOW(), 'Content Strategist', 'Unacademy', 'Remote', 'Remote', 'Marketing', '₹8-15 LPA', 'Create and manage educational content strategy across verticals.', true),
(gen_random_uuid(), NOW(), NOW(), 'Android Developer', 'Darwinbox', 'Hyderabad', 'Full-time', 'Engineering', '₹18-30 LPA', 'Build and maintain the Android app for HR management used by enterprises.', true),
(gen_random_uuid(), NOW(), NOW(), 'Operations Manager', 'Porter', 'Delhi NCR', 'Full-time', 'Operations', '₹12-22 LPA', 'Manage logistics operations and delivery partner network across the city.', true),
(gen_random_uuid(), NOW(), NOW(), 'Finance Analyst', 'Slice', 'Bengaluru', 'Full-time', 'Finance', '₹10-18 LPA', 'Analyze credit risk and financial data for our lending portfolio.', true),
(gen_random_uuid(), NOW(), NOW(), 'Technical Writer', 'Hasura', 'Remote', 'Remote', 'Marketing', '₹10-18 LPA', 'Write clear documentation and tutorials for GraphQL and database developers.', true),
(gen_random_uuid(), NOW(), NOW(), 'HR Business Partner', 'Nykaa', 'Mumbai', 'Full-time', 'Operations', '₹12-20 LPA', 'Partner with business teams to drive talent acquisition and people strategy.', true);

-- ── Admin user ────────────────────────────────────────────────────────────────
-- Password: Admin@2025 (pre-hashed with bcrypt)
INSERT INTO users (id, "createdAt", "updatedAt", email, name, role, password, "isActive", "isVerified") VALUES
(gen_random_uuid(), NOW(), NOW(), 'admin@zoogel.com', 'Zoogel Admin', 'admin', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TiGTNK5p7WUFnvMKCMjGHuvqUHay', true, true)
ON CONFLICT (email) DO NOTHING;
