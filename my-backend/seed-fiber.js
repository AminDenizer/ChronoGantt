const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Task = require('./models/Task');
const ReportSubCategory = require('./models/ReportSubCategory');
const ReportLink = require('./models/ReportLink');

(async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://Denizer:IchBinAminDenizer@mongodb:27017/projectdb?authSource=admin';
  await mongoose.connect(mongoUri);

  // 1. Admin & Workers
  const adminHash = await bcrypt.hash('admin', 10);
  const w1Hash = await bcrypt.hash('worker1', 10);
  const w2Hash = await bcrypt.hash('worker2', 10);

  await User.findOneAndUpdate(
    { username: 'admin' },
    { username: 'admin', password: adminHash, role: 'admin', isActive: true },
    { upsert: true }
  );
  await User.findOneAndUpdate(
    { username: 'worker1' },
    { username: 'worker1', password: w1Hash, role: 'worker', isActive: true, timeTableUrl: '/api/samples/worker1-timetable.html' },
    { upsert: true }
  );
  await User.findOneAndUpdate(
    { username: 'worker2' },
    { username: 'worker2', password: w2Hash, role: 'worker', isActive: true, timeTableUrl: '/api/samples/worker2-timetable.html' },
    { upsert: true }
  );

  // 2. Fiber Optic / FTTH Tasks (10 for worker1 - Passive/Physical, 10 for worker2 - Active/GPON)
  await Task.deleteMany({ ownerId: { $in: ['worker1', 'worker2'] } });
  const tasks = [
    // worker1: زیرساخت پسیو و فیوژن فیبر نوری
    { fa: 'نقشه‌خوانی مسیر و طراحی توپولوژی FTTH', en: 'FTTH Route Survey & Topology', ownerId: 'worker1', startDate: '2026-12-01', endDate: '2026-12-03', isComplete: true },
    { fa: 'تهیه کابل فیبر نوری و تجهیزات پسیو', en: 'Fiber Cable & Passive Procurement', ownerId: 'worker1', startDate: '2026-12-03', endDate: '2026-12-05', isComplete: true },
    { fa: 'کابل‌کشی و داکت‌گذاری مسیر اصلی', en: 'Main Trunk Fiber Cabling', ownerId: 'worker1', startDate: '2026-12-05', endDate: '2026-12-10', isComplete: true },
    { fa: 'آماده‌سازی کابل با استریپر و کلیور', en: 'Fiber Stripping & Cleaving Prep', ownerId: 'worker1', startDate: '2026-12-10', endDate: '2026-12-12', isComplete: true },
    { fa: 'نصب مفصل و باکس‌های توزیع (FAT/ODF)', en: 'Splice Closure & ODF Installation', ownerId: 'worker1', startDate: '2026-12-12', endDate: '2026-12-16', isComplete: false },
    { fa: 'فیوژن کرهای فیبر و نصب پیگتیل', en: 'Core Fusion Splicing & Pigtails', ownerId: 'worker1', startDate: '2026-12-16', endDate: '2026-12-20', isComplete: false },
    { fa: 'نصب اسپلیترهای نوری در باکس‌ها', en: 'Optical Splitter Installation', ownerId: 'worker1', startDate: '2026-12-20', endDate: '2026-12-22', isComplete: false },
    { fa: 'تست OTDR و بررسی افت مسیر', en: 'OTDR Testing & Attenuation Check', ownerId: 'worker1', startDate: '2026-12-22', endDate: '2026-12-25', isComplete: false },
    { fa: 'تست پاورمتر نوری و لیبل‌گذاری', en: 'Optical Power Meter & Labeling', ownerId: 'worker1', startDate: '2026-12-25', endDate: '2026-12-27', isComplete: false },
    { fa: 'مستندسازی نقشه ازبیلت (As-Built)', en: 'As-Built Fiber Documentation', ownerId: 'worker1', startDate: '2026-12-27', endDate: '2026-12-30', isComplete: false },

    // worker2: تجهیزات اکتیو، GPON و تحویل مشترک
    { fa: 'نصب و راه‌اندازی شاسی OLT در مرکز', en: 'OLT Chassis Rack & Power Setup', ownerId: 'worker2', startDate: '2026-12-01', endDate: '2026-12-04', isComplete: true },
    { fa: 'پیکربندی پورت‌های GPON و آپلینک', en: 'GPON Ports & Uplink Config', ownerId: 'worker2', startDate: '2026-12-04', endDate: '2026-12-07', isComplete: true },
    { fa: 'تعریف VLANهای سرویس اینترنت و دیتا', en: 'Service & Management VLAN Setup', ownerId: 'worker2', startDate: '2026-12-07', endDate: '2026-12-10', isComplete: true },
    { fa: 'پچ‌کوردگذاری و اتصال ODF به OLT', en: 'ODF to OLT Patch Cord Linking', ownerId: 'worker2', startDate: '2026-12-10', endDate: '2026-12-12', isComplete: true },
    { fa: 'نصب و رجیستر مودم‌های ONT مشترکین', en: 'Customer ONT Modem Provisioning', ownerId: 'worker2', startDate: '2026-12-12', endDate: '2026-12-17', isComplete: false },
    { fa: 'تنظیم پروفایل پهنای باند و QoS', en: 'Bandwidth Profile & QoS Tuning', ownerId: 'worker2', startDate: '2026-12-17', endDate: '2026-12-20', isComplete: false },
    { fa: 'تست سرعت، پینگ و پایداری لینک', en: 'Throughput & Latency Verification', ownerId: 'worker2', startDate: '2026-12-20', endDate: '2026-12-23', isComplete: false },
    { fa: 'پایش سیگنال RX/TX در پنل مدیریت', en: 'ONT Optical Signal Monitoring', ownerId: 'worker2', startDate: '2026-12-23', endDate: '2026-12-26', isComplete: false },
    { fa: 'رفع خطاهای لایه ۲ و تحویل آزمایشی', en: 'Layer-2 Troubleshooting & UAT', ownerId: 'worker2', startDate: '2026-12-26', endDate: '2026-12-28', isComplete: false },
    { fa: 'تحویل نهایی پروژه به کارفرما', en: 'Final Project Handover', ownerId: 'worker2', startDate: '2026-12-28', endDate: '2026-12-30', isComplete: false }
  ];
  await Task.insertMany(tasks);

  // 3. ReportSubCategories
  const subCats = [
    { fa: 'گزارش ماهانه', en: 'Monthly Summary' },
    { fa: 'گزارش فنی و تست', en: 'Technical & Test Report' },
    { fa: 'برنامه زمان‌بندی', en: 'Work Schedule' }
  ];
  for (const sc of subCats) {
    await ReportSubCategory.findOneAndUpdate({ en: sc.en }, sc, { upsert: true });
  }

  // 4. ReportLinks
  await ReportLink.deleteMany({ ownerId: { $in: ['worker1', 'worker2'] } });
  const links = [
    { nameFa: 'گزارش ماهانه زیرساخت پسیو', nameEn: 'Passive Infrastructure Monthly', url: '/api/samples/worker1-30h.html', ownerId: 'worker1', reportCategory: '30 Hours', reportSubCategory: 'Monthly Summary' },
    { nameFa: 'گزارش تست OTDR و فیوژن', nameEn: 'OTDR & Fusion Test Report', url: '/api/samples/worker1-biweekly.html', ownerId: 'worker1', reportCategory: 'Twice a week', reportSubCategory: 'Technical & Test Report' },

    { nameFa: 'گزارش ماهانه تجهیزات اکتیو', nameEn: 'Active GPON Monthly Report', url: '/api/samples/worker2-30h.html', ownerId: 'worker2', reportCategory: '30 Hours', reportSubCategory: 'Monthly Summary' },
    { nameFa: 'گزارش راه‌اندازی OLT و ONT', nameEn: 'OLT & ONT Commissioning Report', url: '/api/samples/worker2-biweekly.html', ownerId: 'worker2', reportCategory: 'Twice a week', reportSubCategory: 'Technical & Test Report' }
  ];
  await ReportLink.insertMany(links);

  console.log('Fiber Optic seed complete: admin, worker1, worker2, 20 tasks, 3 subcategories, 4 report links.');
  await mongoose.disconnect();
})();
