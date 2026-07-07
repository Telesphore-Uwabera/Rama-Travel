/**
 * Seeds the database with default data.
 * Usage: npm run db:seed
 *
 * Seeds:
 *   - Admin user
 *   - 7 default tour packages
 *   - 7 opportunities (jobs + scholarships)
 *   - 6 featured testimonials/reviews
 */
const bcrypt = require('bcryptjs');
const pool   = require('./pool');
require('dotenv').config();

async function seed() {
  const client = await pool.connect();
  try {
    console.log('⏳ Running seeds…\n');

    /* ── 1. Admin user ── */
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@ramatravels.com';
    const adminPw    = 'Admin@RamaTravels2025';
    const hash       = await bcrypt.hash(adminPw, 12);

    await client.query(`
      INSERT INTO users (first_name, last_name, email, password_hash, role, status, email_verified)
      VALUES ($1, $2, $3, $4, 'admin', 'active', TRUE)
      ON CONFLICT (email) DO NOTHING
    `, ['Admin', 'Rama', adminEmail, hash]);
    console.log(`✅ Admin user → ${adminEmail} / ${adminPw}`);
    console.log('   ⚠️  Change this password after first login!\n');

    /* ── 2. Tours ── */
    const tours = [
      ['Rwanda Gorilla Trekking', 'rwanda', 'An extraordinary encounter with mountain gorillas in their natural habitat. Includes guided trekking, accommodation, and all meals.', '3 Days', 'Max 8 People', 'Volcanoes NP', 1850, '/ person', 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=82', 'Best Seller', true, 1],
      ['Kigali Cultural Experience', 'rwanda', 'Immerse yourself in Rwanda\'s vibrant culture, history, and stunning landscapes. Visit memorials, traditional villages, and local markets.', '5 Days', 'Max 15 People', 'Kigali & Beyond', 950, '/ person', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=82', 'Popular', true, 2],
      ['Akagera Wildlife Safari', 'rwanda', 'Experience the Big Five in Rwanda\'s premier savannah national park. Game drives, boat safaris, and luxury tented camp included.', '4 Days', 'Max 12 People', 'Akagera NP', 1200, '/ person', 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=82', 'Wildlife', true, 3],
      ['Europe Grand Tour', 'europe', 'Experience the best of Europe — Paris, Rome, Amsterdam, Barcelona and Prague. Flights, 4-star hotels, guided tours included.', '15 Days', 'Max 20 People', '5 Countries', 3500, '/ person', 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=82', 'Premium', true, 4],
      ['Kenya Maasai Mara Safari', 'africa', 'Witness the Great Migration. Luxury lodge accommodation, daily game drives, and bush dinners under the stars.', '7 Days', 'Max 10 People', 'Nairobi & Mara', 2800, '/ person', 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=82', 'Luxury', true, 5],
      ['Dubai & UAE Discovery', 'asia', 'Burj Khalifa, desert safaris, gold souk, and Abu Dhabi\'s Sheikh Zayed Mosque. Luxury hotels and full-board meals.', '8 Days', 'Max 20 People', 'Dubai & Abu Dhabi', 2200, '/ person', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=82', 'Exotic', true, 6],
      ['Zanzibar Island Escape', 'africa', 'Pristine white-sand beaches, historic Stone Town, and spice farm tours on Tanzania\'s iconic island paradise.', '6 Days', 'Max 16 People', 'Stone Town & Beaches', 1650, '/ person', 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=1200&q=82', 'Relaxation', false, 7],
    ];

    let toursInserted = 0;
    for (const t of tours) {
      const r = await client.query(
        `INSERT INTO tours (title,category,description,duration,max_people,location,price,price_note,image_url,badge,is_featured,sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) ON CONFLICT DO NOTHING RETURNING id`,
        t
      );
      if (r.rows.length) toursInserted++;
    }
    console.log(`✅ Tours → ${toursInserted} inserted\n`);

    /* ── 3. Opportunities ── */
    const opps = [
      ['scholarship','DAAD Scholarships for Development','Germany','German Academic Exchange Service (DAAD)','2024-11-30','Full scholarships for postgraduate study in Germany for students from developing countries.','Bachelor\'s degree, 2+ years work experience, English/German proficiency','Full tuition, monthly stipend €934, travel allowance, health insurance',true],
      ['scholarship','Chevening Scholarship','United Kingdom','UK Foreign Commonwealth & Development Office','2024-11-08','UK government fully-funded master\'s degrees at top UK universities.','Bachelor\'s degree, 2+ years work experience, IELTS 6.5+','Full tuition, living allowance, flights, visa costs covered',true],
      ['scholarship','Eiffel Excellence Scholarship','France','French Ministry for Europe and Foreign Affairs','2024-01-10','Scholarships for high-achieving international students for master\'s and PhD programs in France.','Excellent academic record, under 30 years old for master\'s','Monthly allowance €1,181–1,400, one-way ticket, health insurance',false],
      ['scholarship','CSC Scholarship (China)','China','Chinese Scholarship Council','2024-03-15','Full Chinese government scholarships for bachelor, master and doctoral programs.','High school or bachelor diploma, under 35, good health','Tuition waiver, accommodation, monthly stipend, medical insurance',true],
      ['job','Skilled Nurse Placement — Germany','Germany','German Healthcare Recruitment Network',null,'Placement programme for registered nurses in German hospitals and care facilities.','Registered nurse diploma, German B1 language, 2+ years experience','Salary €2,500–3,800/month, accommodation support, work permit sponsorship',true],
      ['job','IT Engineer Opportunities — Canada','Canada','Canadian Tech Employers Network',null,'Full-time software engineering and IT positions at Canadian companies with work permit support.','CS degree or equivalent, 3+ years experience, English proficiency','Salary CAD 70,000–120,000/year, employer-sponsored work permit, relocation support',true],
      ['job','Hospitality & F&B Positions — UAE','United Arab Emirates','Dubai Hospitality Group',null,'Multiple openings in hotels, restaurants and resorts across Dubai and Abu Dhabi.','Hospitality diploma or 2+ years experience, basic English','Salary AED 3,000–6,000/month, visa + accommodation provided, return ticket',false],
    ];

    let oppsInserted = 0;
    for (const o of opps) {
      const r = await client.query(
        `INSERT INTO opportunities (type,title,country,organization,deadline,description,requirements,benefits,is_featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT DO NOTHING RETURNING id`,
        o
      );
      if (r.rows.length) oppsInserted++;
    }
    console.log(`✅ Opportunities → ${oppsInserted} inserted\n`);

    /* ── 4. Reviews / Testimonials ── */
    const reviews = [
      ['Jean Paul Nkurunziza','study_visa','University of Toronto, Canada',5,'Rama Travels made my dream of studying in Canada a reality. Their guidance throughout the entire visa and admission process was absolutely exceptional.',true,true],
      ['Grace Mukamana','work_visa','Berlin, Germany',5,'Thanks to Rama Travels, I got my work visa for Germany within 4 months. I\'m now working as a nurse in Berlin! The team was incredibly professional.',true,true],
      ['David Mwiza','tours','Europe Grand Tour',5,'The 15-day Europe tour was absolutely amazing! From flight bookings to hotel arrangements, everything was perfect. Rama Travels truly delivers.',true,true],
      ['Claudine Uwera','flight','Multiple Destinations',5,'I\'ve used Rama Travels for three international flights. The prices are always competitive and the service is outstanding. My go-to agency!',true,true],
      ['Patrick Bizimana','study_visa','University of Melbourne, Australia',5,'The scholarship guidance alone was worth it. Rama Travels found me a partial scholarship I didn\'t even know existed. Now studying engineering in Melbourne!',true,true],
      ['Marie Claire Ingabire','work_visa','London, United Kingdom',5,'Professional, honest, and genuinely caring. My UK skilled worker visa was approved in 3 weeks. Rama Travels\' knowledge of immigration requirements is unmatched.',true,true],
    ];

    let reviewsInserted = 0;
    for (const rv of reviews) {
      const r = await client.query(
        `INSERT INTO reviews (name,service_type,destination,rating,quote,is_approved,is_featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT DO NOTHING RETURNING id`,
        rv
      );
      if (r.rows.length) reviewsInserted++;
    }
    console.log(`✅ Reviews → ${reviewsInserted} inserted\n`);

    console.log('🎉 All seeds complete!');
    console.log('\n📋 Run: npm run db:migrate  (create tables first)');
    console.log('📋 Then: npm run db:seed   (this file)');

  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
