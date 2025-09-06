// پیام خوش‌آمدگویی
const welcomeMessage = "به Vexo.wz خوش آمدید! بهترین DNSها برای کنسول بازی";

// تابع تولید اعداد رندوم برای سازگاری
function getRandomCompatibility(isFeatured = false) {
    if (isFeatured) {
        return Math.floor(Math.random() * (96 - 75 + 1)) + 75;
    } else {
        return Math.floor(Math.random() * (43 - 32 + 1)) + 32;
    }
}

// داده‌های DNS
const dnsServers = [
    {
        id: 1,
        primary: "8.8.8.8",
        secondary: "8.8.4.4",
        tags: ["سرعت بالا", "پینگ پایین", "گوگل"],
        compatibility: getRandomCompatibility(true)
    },
    {
        id: 2,
        primary: "1.1.1.1",
        secondary: "1.0.0.1",
        tags: ["امنیت بالا", "کلادفلر", "پرسرعت"],
        compatibility: getRandomCompatibility(true)
    },
    {
        id: 3,
        primary: "208.67.222.222",
        secondary: "208.67.220.220",
        tags: ["اپن دی‌ان‌اس", "فیلترینگ", "مقاوم"],
        compatibility: getRandomCompatibility(true)
    },
    {
        id: 4,
        primary: "9.9.9.9",
        secondary: "149.112.112.112",
        tags: ["امنیت", "کواتارو", "حریم خصوصی"],
        compatibility: getRandomCompatibility(true)
    },
    {
        id: 5,
        primary: "185.228.168.9",
        secondary: "185.228.169.9",
        tags: ["فیلترینگ", "کودفیلتر", "ایران"],
        compatibility: getRandomCompatibility(false)
    },
    {
        id: 6,
        primary: "94.140.14.14",
        secondary: "94.140.15.15",
        tags: ["ادی گارد", "امنیت", "حریم خصوصی"],
        compatibility: getRandomCompatibility(false)
    },
    {
        id: 7,
        primary: "76.76.2.0",
        secondary: "76.76.10.0",
        tags: ["کنترل والدین", "امنیت", "فیلتر"],
        compatibility: getRandomCompatibility(false)
    },
    {
        id: 8,
        primary: "4.2.2.4",
        secondary: "4.2.2.6",
        tags: ["قدیمی", "پرسرعت", "Level3"],
        compatibility: getRandomCompatibility(false)
    }
];

// آمار DNS
const dnsStats = {
    1: {
        satisfaction: [5, 10, 25, 40, 20],
        devices: [65, 35],
        providers: [30, 35, 20, 15]
    },
    2: {
        satisfaction: [2, 8, 20, 45, 25],
        devices: [60, 40],
        providers: [25, 40, 15, 20]
    },
    3: {
        satisfaction: [10, 15, 30, 35, 10],
        devices: [70, 30],
        providers: [35, 30, 25, 10]
    },
    4: {
        satisfaction: [5, 12, 28, 38, 17],
        devices: [55, 45],
        providers: [20, 35, 30, 15]
    },
    5: {
        satisfaction: [15, 20, 35, 25, 5],
        devices: [80, 20],
        providers: [40, 35, 15, 10]
    },
    6: {
        satisfaction: [8, 12, 30, 35, 15],
        devices: [50, 50],
        providers: [25, 30, 25, 20]
    },
    7: {
        satisfaction: [10, 15, 35, 30, 10],
        devices: [65, 35],
        providers: [30, 35, 20, 15]
    },
    8: {
        satisfaction: [20, 25, 35, 15, 5],
        devices: [75, 25],
        providers: [45, 30, 15, 10]
    }
};

// نظرات کاربران
const userReviews = [
    {
        name: "محمد رضایی",
        city: "تهران",
        rating: 5,
        date: "۱۴۰۲/۰۵/۱۵",
        comment: "با استفاده از DNSهای این سایت، پینگ من از ۱۵۰ به ۷۰ کاهش یافت. واقعاً عالی هستن!"
    },
    {
        name: "فاطمه محمدی",
        city: "مشهد",
        rating: 4,
        date: "۱۴۰۲/۰۵/۱۲",
        comment: "من برای کنسول پلی‌استیشن از DNSهای این سایت استفاده کردم و سرعت دانلودم چندین برابر شد."
    },
    {
        name: "امیرحسین کریمی",
        city: "اصفهان",
        rating: 5,
        date: "۱۴۰۲/۰۵/۱۰",
        comment: "بهترین DNSهایی که تا به حال استفاده کردم. ممنون از تیم پشتیبانی که همیشه پاسخگو هستند."
    },
    {
        name: "زهرا احمدی",
        city: "تبریز",
        rating: 4,
        date: "۱۴۰۲/۰۵/۰۸",
        comment: "سرعت اتصال من رو خیلی بهبود بخشید. مخصوصاً برای بازیهای آنلاین خیلی بهتر شده."
    },
    {
        name: "علی حسینی",
        city: "شیراز",
        rating: 5,
        date: "۱۴۰۲/۰۵/۰۵",
        comment: "من از DNS شماره ۲ استفاده کردم و واقعاً راضی هستم. پینگ من در بازی کال آف دیوتی از ۲۰۰ به ۱۲۰ رسید."
    }
];

// DNSهای برگزیده کاربران
let userFeaturedDNS = [];