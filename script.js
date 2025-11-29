
// Tailwind Config
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                background: 'var(--bg-primary)',
                surface: 'var(--bg-surface)',
                card: 'var(--bg-card)',
                border: 'var(--border-color)', 
                primary: 'var(--text-primary)', 
                secondary: 'var(--text-secondary)', 
                accent: '#8b5cf6', // Violet
                neon: '#00f3ff', // Cyan Neon
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                persian: ['Vazirmatn', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'glitch': 'glitch 1s linear infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                glitch: {
                    '2%, 64%': { transform: 'translate(2px,0) skew(0deg)' },
                    '4%, 60%': { transform: 'translate(-2px,0) skew(0deg)' },
                    '62%': { transform: 'translate(0,0) skew(5deg)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        }
    }
}


// React Application
const { useState, useEffect, useRef } = React;
const { motion, AnimatePresence, useSpring, useMotionValue, useTransform, useScroll, useTransform: useMotionTransform } = window.Motion || {};

// --- Utilities ---
const Icon = ({ name, size = 24, className = "" }) => {
    const ref = useRef(null);
    useEffect(() => {
        if (window.lucide && ref.current) {
            ref.current.innerHTML = `<i data-icon-name="${name}"></i>`;
            window.lucide.createIcons({
                root: ref.current,
                nameAttr: 'data-icon-name',
                attrs: { class: `lucide lucide-${name} ${className}`, width: size, height: size }
            });
        }
    }, [name, className, size]);
    return <span ref={ref} className="inline-flex items-center justify-center" style={{ verticalAlign: 'middle' }} />;
};

const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price);
}


const API_URL = 'api.php';

// --- Data & Translations ---
const translations = {
    fa: {
        nav: { home: 'خانه', portfolio: 'نمونه کارها', templates: 'قالب‌ها', blog: 'وبلاگ', services: 'خدمات', contact: 'همکاری' },
        home: {
            badge: 'آینده وب اینجاست',
            heroTitle1: 'مهندسی',
            heroTitle2: 'رویاهای دیجیتال',
            heroDesc: 'جایی که کدنویسی با هنر ترکیب می‌شود. ما استانداردهای وب را بازتعریف می‌کنیم تا کسب‌وکار شما در قله تکنولوژی بایستد.',
            cta: 'شروع پروژه',
            stats: { speed: 'سرعت لود', sec: 'امنیت', infra: 'زیرساخت', tech: 'تکنولوژی', speedVal: 'زیر ۰.۱ ثانیه', secVal: 'تضمین ۱۰۰٪', infraVal: 'Next.js 14', techVal: 'Headless' },
            aboutBadge: 'درباره تیم ما',
            aboutTitle: 'ما کیمیاگران عصر دیجیتال هستیم',
            aboutDesc: 'وب‌مانیا یک شرکت معمولی نیست؛ ما یک آزمایشگاه خلاقیت هستیم. تیمی متشکل از برنامه‌نویسان وسواسی و طراحان کمال‌گرا که دور هم جمع شده‌اند تا اینترنت را به جای قشنگ‌تری تبدیل کنند. ما اعتقاد داریم هر خط کد باید هدفی داشته باشد و هر پیکسل باید داستانی را روایت کند.',
            aboutCta: 'شروع همکاری با ما',
            whyTitle: 'چرا پروژه بعدی شما موفق می‌شود؟',
            whySubtitle: 'چون ما روی ۴ اصل کلیدی تمرکز می‌کنیم که فروش شما را تضمین می‌کند.',
            whyCards: [
                { title: "طراحی روان‌شناختی", desc: "ما فقط خوشگل طراحی نمی‌کنیم؛ ما جوری طراحی می‌کنیم که کاربر مجبور به خرید شود. استفاده از اصول روانشناسی رنگ و چیدمان." },
                { title: "سرعت فضایی", desc: "مشتری ۳ ثانیه صبر می‌کند، بعد می‌رود سراغ رقیب. ما با تکنولوژی Next.js سایتی می‌سازیم که در کسری از ثانیه باز شود." },
                { title: "ساختار Google Friendly", desc: "ما سئوکار نیستیم، اما جاده را برای سئوکار شما آسفالت می‌کنیم. کدنویسی معنایی (Semantic) و رعایت Core Web Vitals." },
                { title: "معماری رشد نامحدود", desc: "سایت شما با کدنویسی اختصاصی (React) ساخته می‌شود. یعنی هر زمان هر فیچری بخواهید، بدون محدودیت‌های وردپرس قابل اجراست." }
            ],
            portfolioTitle: 'شاهکارهای دیجیتال',
            portfolioBtn: 'مشاهده گالری کامل',
            templatesBadge: 'اقتصادی و سریع',
            templatesTitle: 'زمان یا بودجه محدود دارید؟',
            templatesDesc: 'نگران نباشید. با قالب‌های آماده و اختصاصی وب‌مانیا، همان کیفیت کدنویسی را با هزینه کمتر و در کمتر از ۲۴ ساعت تحویل بگیرید.',
            templatesBtn: 'مشاهده قالب‌ها',
            templatesNote: 'شروع از ۲.۹۰۰'
        },
        portfolio: { 
            title: 'آثار خلق شده', 
            subtitle: 'پروژه‌هایی که با عشق و کد خالص ساخته شده‌اند.', 
            filters: {all: 'همه', shop: 'فروشگاهی', landing: 'لندینگ', web3: 'وب ۳', saas: 'SaaS', dashboard: 'دشبورد', pwa: 'PWA'} 
        },
        templates: { 
            title: 'قالب‌های آماده', 
            subtitle: 'شروع سریع با قالب‌های حرفه‌ای و بهینه.', 
            filters: {all: 'همه', shop: 'فروشگاهی', startup: 'شرکتی', personal: 'شخصی'}, 
            currency: 'تومان', 
            view: 'نمایش قالب',
            buy: 'خرید قالب',
            preview: 'پیش‌نمایش',
            back: 'بازگشت به لیست',
            ready: 'آماده استفاده'
        },
        blog: { title: 'مجله تکنولوژی', subtitle: 'جدیدترین مقالات دنیای وب، سئو و برنامه‌نویسی', readArticle: 'مطالعه مقاله', back: 'بازگشت به وبلاگ' },
        services: {
            title: 'خدمات تخصصی وب‌مانیا',
            subtitle: 'ما مجموعه‌ای از خدمات سطح بالا را ارائه می‌دهیم که برای کسب‌وکارهای جدی و رو به رشد طراحی شده‌اند.',
            consultTitle: 'پروژه خاصی در ذهن دارید؟',
            consultDesc: 'همین حالا ایده خود را با ما در میان بگذارید تا بهترین راهکار را به شما پیشنهاد دهیم.',
            consultBtn: 'شروع مشاوره رایگان',
            items: [
                { title: 'وب اپلیکیشن پیشرونده (PWA)', desc: 'تبدیل سایت به اپلیکیشن موبایل بدون هزینه اضافی. قابل نصب روی Android و iOS، کارکرد آفلاین و سرعت اجرای فوق‌العاده.', features: ['بدون نیاز به اپ استور', 'ارسال نوتیفیکیشن', 'حجم بسیار کم'] },
                { title: 'معماری Headless', desc: 'جدا کردن فرانت‌اند و بک‌اند برای دستیابی به بالاترین سطح امنیت و سرعت. استفاده از تکنولوژی‌های روز مثل Next.js و React.', features: ['امنیت ۱۰۰٪', 'سرعت لود زیر ۱ ثانیه', 'مقیاس‌پذیری نامحدود'] },
                { title: 'طراحی رابط کاربری (UI/UX)', desc: 'ما فقط سایت نمی‌سازیم، ما تجربه خلق می‌کنیم. طراحی اختصاصی بر اساس روانشناسی رنگ و رفتار کاربر برای افزایش فروش.', features: ['طراحی اختصاصی', 'رعایت اصول UX', 'انیمیشن‌های تعاملی'] },
                { title: 'زیرساخت سئو', desc: 'کدنویسی معنایی (Semantic) و رعایت تمام استانداردهای گوگل. ما جاده را برای رسیدن شما به صفحه اول هموار می‌کنیم.', features: ['اسکیما مارک‌آپ', 'Core Web Vitals', 'سایت‌مپ اتوماتیک'] }
            ]
        },
        contact: {
            title: 'شروع همکاری',
            subtitle: 'ما پروژه‌های معمولی قبول نمی‌کنیم. اگر دنبال کیفیت جهانی هستید، فرم را پر کنید.',
            steps: ['اطلاعات پایه', 'درباره کسب‌وکار', 'بودجه و زمان', 'شرح ایده'],
            send: 'ارسال درخواست',
            success: 'درخواست شما با موفقیت ثبت شد!',
            hours: 'ساعات پاسخگویی',
            hoursVal: 'شنبه تا پنجشنبه - ۹ صبح تا ۹ شب',
            placeholders: {
                name: 'نام و نام خانوادگی',
                phone: 'شماره تماس',
                desc: 'توضیح کوتاه درباره کسب و کار شما...',
                idea: 'ایده یا ویژگی خاصی که در ذهن دارید را بنویسید...'
            },
            next: 'مرحله بعد',
            budget: ['۲۰ تا ۵۰ میلیون', '۵۰ تا ۱۰۰ میلیون', '۱۰۰ تا ۲۰۰ میلیون', 'بالای ۲۰۰ میلیون']
        },
        footer: {
            copyright: 'WEB MANIA STUDIO © 2023',
            links: { home: 'خانه', portfolio: 'نمونه‌کارها', blog: 'وبلاگ', templates: 'قالب‌ها' }
        },
        preview: { close: 'بستن' }
    },
    en: {
        nav: { home: 'Home', portfolio: 'Portfolio', templates: 'Templates', blog: 'Blog', services: 'Services', contact: 'Contact' },
        home: {
            badge: 'Future of Web is Here',
            heroTitle1: 'Engineering',
            heroTitle2: 'Digital Dreams',
            heroDesc: 'Where coding meets art. We redefine web standards so your business stands at the peak of technology.',
            cta: 'Start Project',
            stats: { speed: 'Load Speed', sec: 'Security', infra: 'Infrastructure', tech: 'Technology', speedVal: '< 0.1s', secVal: '100% Guarantee', infraVal: 'Next.js 14', techVal: 'Headless' },
            aboutBadge: 'About Our Team',
            aboutTitle: 'We Are Digital Alchemists',
            aboutDesc: 'WebMania is not an ordinary company; we are a creativity lab. A team of obsessive developers and perfectionist designers gathered to make the internet a better place. We believe every line of code must have a purpose.',
            aboutCta: 'Work With Us',
            whyTitle: 'Why Your Next Project Will Succeed',
            whySubtitle: 'Because we focus on 4 key principles that guarantee your sales.',
            whyCards: [
                { title: "Neuromarketing Design", desc: "We don't just design prettily; we design so the user feels compelled to buy. Using color psychology and layout principles." },
                { title: "Rocket Speed", desc: "Customers wait 3 seconds, then go to a competitor. We build sites with Next.js that load in a fraction of a second." },
                { title: "Google Friendly Structure", desc: "We aren't SEO experts, but we pave the road for them. Semantic coding and Core Web Vitals compliance." },
                { title: "Infinite Growth Architecture", desc: "Your site is built with custom coding (React). Meaning whenever you want a feature, it's doable without WordPress limits." }
            ],
            portfolioTitle: 'Digital Masterpieces',
            portfolioBtn: 'View Full Gallery',
            templatesBadge: 'Fast & Economic',
            templatesTitle: 'Limited Time or Budget?',
            templatesDesc: 'Don\'t worry. With WebMania\'s ready and custom templates, get the same coding quality at a lower cost and in less than 24 hours.',
            templatesBtn: 'View Templates',
            templatesNote: 'Starts from $100'
        },
        portfolio: { 
            title: 'Created Works', 
            subtitle: 'Projects built with love and pure code.', 
            filters: {all: 'All', shop: 'E-Commerce', landing: 'Landing', web3: 'Web3', saas: 'SaaS', dashboard: 'Dashboard', pwa: 'PWA'} 
        },
        templates: { 
            title: 'Ready Templates', 
            subtitle: 'Quick start with professional and optimized templates.', 
            filters: {all: 'All', shop: 'Store', startup: 'Startup', personal: 'Personal'}, 
            currency: 'Toman', 
            view: 'View Template',
            buy: 'Buy Template',
            preview: 'Live Preview',
            back: 'Back to List',
            ready: 'READY TO USE'
        },
        blog: { title: 'Tech Magazine', subtitle: 'Latest articles on Web, SEO, and Programming', readArticle: 'Read Article', back: 'Back to Blog' },
        services: {
            title: 'WebMania Specialized Services',
            subtitle: 'We offer high-end services designed for serious and growing businesses.',
            consultTitle: 'Have a specific project in mind?',
            consultDesc: 'Share your idea with us right now so we can suggest the best solution.',
            consultBtn: 'Start Free Consultation',
            items: [
                { title: 'Progressive Web App (PWA)', desc: 'Turn your site into a mobile app without extra cost. Installable on Android & iOS, offline capability, and super fast execution.', features: ['No App Store needed', 'Push Notifications', 'Low Storage Usage'] },
                { title: 'Headless Architecture', desc: 'Separating frontend and backend to achieve the highest level of security and speed. Using modern tech like Next.js and React.', features: ['100% Security', 'Load speed under 1s', 'Infinite Scalability'] },
                { title: 'UI/UX Design', desc: 'We don\'t just build sites, we create experiences. Custom design based on color psychology and user behavior to increase sales.', features: ['Custom Design', 'UX Principles', 'Interactive Animations'] },
                { title: 'SEO Infrastructure', desc: 'Semantic coding and following all Google standards. We pave the road for you to reach the first page.', features: ['Schema Markup', 'Core Web Vitals', 'Auto Sitemap'] }
            ]
        },
        contact: {
            title: 'Start Collaboration',
            subtitle: 'We don\'t accept ordinary projects. If you are looking for global quality, fill out the form.',
            steps: ['Basic Info', 'About Business', 'Budget & Time', 'Idea Description'],
            send: 'Submit Request',
            success: 'Your request has been successfully submitted!',
            hours: 'Support Hours',
            hoursVal: 'Sat to Thu - 9 AM to 9 PM',
            placeholders: {
                name: 'Full Name',
                phone: 'Phone Number',
                desc: 'Short description of your business...',
                idea: 'Write the idea or special feature you have in mind...'
            },
            next: 'Next Step',
            budget: ['20-50 Million', '50-100 Million', '100-200 Million', 'Above 200 Million']
        },
        footer: { copyright: 'WEB MANIA STUDIO © 2023', links: { home: 'Home', portfolio: 'Portfolio', blog: 'Blog', templates: 'Templates' } },
        preview: { close: 'Close' }
    }
};

// --- Components ---

const SpotlightCard = ({ children, className = "", onClick }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <div
            className={`group relative border border-border bg-card/50 overflow-hidden rounded-3xl ${className}`}
            onMouseMove={handleMouseMove}
            onClick={onClick}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionValue(
                        `radial-gradient(650px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.15), transparent 80%)`
                    ),
                }}
            />
            <div className="relative h-full">{children}</div>
        </div>
    );
};

const IntroOverlay = ({ onComplete }) => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let width, height, stars = [];
        let animationId;
        const resize = () => {
            width = window.innerWidth; height = window.innerHeight;
            canvas.width = width; canvas.height = height;
            initStars();
        };
        const initStars = () => {
            stars = [];
            const count = width < 768 ? 60 : 150; // Reduced star count for performance
            for (let i = 0; i < count; i++) stars.push({
                x: Math.random() * width - width / 2,
                y: Math.random() * height - height / 2,
                z: Math.random() * width
            });
        };
        const draw = () => {
            ctx.fillStyle = 'black'; ctx.fillRect(0, 0, width, height);
            const cx = width / 2, cy = height / 2;
            for (let star of stars) {
                star.z -= 15;
                if (star.z <= 0) {
                    star.z = width; star.x = Math.random() * width - width / 2; star.y = Math.random() * height - height / 2;
                }
                const x = (star.x / star.z) * width + cx;
                const y = (star.y / star.z) * height + cy;
                const size = (1 - star.z / width) * 4;
                const opacity = (1 - star.z / width);
                ctx.beginPath(); ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
                ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.5})`; 
                ctx.lineWidth = size / 2; ctx.moveTo(x, y);
                ctx.lineTo((star.x / (star.z + 50)) * width + cx, (star.y / (star.z + 50)) * height + cy); ctx.stroke();
            }
            animationId = requestAnimationFrame(draw);
        };
        window.addEventListener('resize', resize); resize(); draw();
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationId);
        }
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0, pointerEvents: 'none' }}
            transition={{ duration: 1, delay: 4.5, ease: "easeInOut" }}
            onAnimationComplete={onComplete}
        >
            <canvas ref={canvasRef} id="warp-canvas" />
            <div className="relative z-10 flex flex-col items-center">
                <motion.div
                    initial={{ scale: 0, opacity: 1, borderWidth: "100px" }}
                    animate={{ scale: 20, opacity: 0, borderWidth: "0px" }}
                    transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
                    className="absolute w-32 h-32 rounded-full border-white"
                />
                <motion.div
                    initial={{ scale: 0.5, opacity: 0, filter: "blur(20px)" }}
                    animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.5, delay: 2 }}
                    className="mb-4"
                >
                    <div className="text-6xl md:text-8xl font-black text-white tracking-tighter glitch-text" data-text="WEB MANIA">WEB MANIA</div>
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }} className="font-mono text-accent text-sm md:text-lg">
                    <span className="text-white">&gt;</span> INITIALIZING_SYSTEM...
                </motion.div>
            </div>
            <motion.div className="absolute top-0 left-0 w-full h-1/2 bg-black border-b border-zinc-800" animate={{ y: "-100%" }} transition={{ duration: 1.2, delay: 4, ease: [0.76, 0, 0.24, 1] }} />
            <motion.div className="absolute bottom-0 left-0 w-full h-1/2 bg-black border-t border-zinc-800" animate={{ y: "100%" }} transition={{ duration: 1.2, delay: 4, ease: [0.76, 0, 0.24, 1] }} />
        </motion.div>
    );
};

const MinimalFooter = ({ t, setPage }) => (
    <footer className="w-full py-8 border-t border-white/5 relative z-10 bg-black/50 backdrop-blur-sm mt-auto pb-28 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
            <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-right">
                 <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-accent/20 rounded-xl flex items-center justify-center text-accent text-xs font-bold border border-accent/20">W</div>
                    <span className="text-sm font-bold tracking-tight">WEB MANIA</span>
                 </div>
                 <span className="hidden md:inline text-zinc-700">|</span>
                <span className="text-xs text-zinc-500 font-mono">{t.footer.copyright}</span>
            </div>
            
            <div className="hidden md:flex gap-8 text-xs font-medium text-zinc-500">
                <button onClick={() => setPage('home')} className="hover:text-accent transition-colors">{t.footer.links.home}</button>
                <button onClick={() => setPage('portfolio')} className="hover:text-accent transition-colors">{t.footer.links.portfolio}</button>
                <button onClick={() => setPage('blog')} className="hover:text-accent transition-colors">{t.footer.links.blog}</button>
                <button onClick={() => setPage('templates')} className="hover:text-accent transition-colors">{t.footer.links.templates}</button>
            </div>

            <div className="flex gap-5">
                <a href="https://instagram.com/webmania.studio" target="_blank" className="text-zinc-600 hover:text-accent transition-colors p-2 hover:bg-accent/10 rounded-full"><Icon name="instagram" size={18} /></a>
                <a href="https://t.me/+989934686048" target="_blank" className="text-zinc-600 hover:text-accent transition-colors p-2 hover:bg-accent/10 rounded-full"><Icon name="send" size={18} /></a>
                <a href="https://github.com/webmaniastudio" target="_blank" className="text-zinc-600 hover:text-accent transition-colors p-2 hover:bg-accent/10 rounded-full"><Icon name="github" size={18} /></a>
            </div>
        </div>
    </footer>
);

const Navbar = ({ lang, setLang, theme, setTheme, currentPage, setPage, t }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    const toggleLang = () => setLang(prev => prev === 'fa' ? 'en' : 'fa');
    const navLinks = [
        { id: 'home', label: t.nav.home, icon: 'home' },
        { id: 'portfolio', label: t.nav.portfolio, icon: 'briefcase' },
        { id: 'templates', label: t.nav.templates, icon: 'layout-template' },
        { id: 'services', label: t.nav.services, icon: 'zap' },
        { id: 'blog', label: t.nav.blog, icon: 'book-open' },
        { id: 'contact', label: t.nav.contact, icon: 'phone' },
    ];

    return (
        <>
            <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ delay: 2.8, duration: 0.5 }} className="fixed top-0 left-0 right-0 z-40 px-4 py-4 pointer-events-none">
                <div className="pointer-events-auto max-w-6xl mx-auto glass rounded-full px-4 py-3 flex items-center justify-between shadow-2xl shadow-black/10">
                    <div
  className="flex items-center gap-3 cursor-pointer"
  onClick={() => setPage('home')}
>
  <div className="w-11 h-11 rounded-full overflow-hidden bg-black flex items-center justify-center">
    <img
      src="icon.png"
      alt="Web Mania logo"
      className="w-full h-full object-contain"
    />
  </div>
  <span className="font-bold text-lg hidden md:block tracking-tight">
    Web Mania
  </span>
</div>

                    <div className="hidden md:flex items-center gap-1 bg-primary/5 rounded-full p-1 border border-primary/5">
                        {navLinks.map((link) => (
                            <button 
                                key={link.id} 
                                onClick={() => setPage(link.id)} 
                                className={
                                    link.id === 'contact' 
                                    ? "ml-2 px-6 py-2 rounded-full text-sm font-bold bg-accent text-white hover:scale-105 transition-transform shadow-lg shadow-accent/20 flex items-center gap-2"
                                    : `relative px-5 py-2 rounded-full text-sm font-bold transition-all overflow-hidden ${currentPage === link.id ? 'text-background' : 'text-secondary hover:text-primary'}`
                                }
                            >
                                {currentPage === link.id && link.id !== 'contact' && <motion.div layoutId="activeTab" className="absolute inset-0 bg-primary rounded-full" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />}
                                <span className="relative z-10">{link.label}</span>
                                {link.id === 'contact' && <Icon name="arrow-left" size={16} />}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={toggleLang} className="w-16 h-9 bg-surface/50 backdrop-blur-md rounded-full relative border border-border cursor-pointer flex items-center p-1" dir="ltr">
                            <motion.div 
                                className="absolute top-1 bottom-1 w-7 bg-primary rounded-full shadow-md z-0" 
                                animate={{ x: lang === 'en' ? 0 : 28 }} 
                                transition={{ type: "spring", stiffness: 500, damping: 30 }} 
                            />
                            <div className="relative z-10 w-full flex justify-between px-2 text-[10px] font-black">
                                <span className={`transition-colors duration-300 ${lang === 'en' ? 'text-background' : 'text-secondary'}`}>EN</span>
                                <span className={`transition-colors duration-300 ${lang === 'fa' ? 'text-background' : 'text-secondary'}`}>FA</span>
                            </div>
                        </button>
                        <button onClick={toggleTheme} className="w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-border hover:border-accent transition-colors relative overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div key={theme} initial={{ y: 20, opacity: 0, rotate: 90 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: -20, opacity: 0, rotate: -90 }} transition={{ duration: 0.2 }}><Icon name={theme === 'dark' ? 'moon' : 'sun'} size={18} /></motion.div>
                            </AnimatePresence>
                        </button>
                        <button onClick={() => setMenuOpen(true)} className="md:hidden w-10 h-10 rounded-full bg-surface flex items-center justify-center border border-border"><Icon name="menu" size={20} /></button>
                    </div>
                </div>
            </motion.nav>
            <AnimatePresence>
                {menuOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }} 
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
                        onClick={() => setMenuOpen(false)}
                    >
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="absolute left-0 top-0 bottom-0 w-full sm:w-80 bg-[#09090b]/95 border-r border-white/10 p-6 flex flex-col relative overflow-hidden shadow-2xl"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
                            <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-[80px] pointer-events-none"></div>

                            <div className="flex justify-between items-center mb-12 relative z-10">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white"><Icon name="command" size={18} /></div>
                                    <span className="text-xl font-bold tracking-tight text-white">MENU</span>
                                </div>
                                <button 
                                    onClick={() => setMenuOpen(false)} 
                                    className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                                >
                                    <Icon name="x" size={20} />
                                </button>
                            </div>

                            <div className="flex flex-col gap-2 relative z-10">
                                {navLinks.map((link, i) => (
                                    <motion.button 
                                        key={link.id} 
                                        initial={{ opacity: 0, x: -20 }} 
                                        animate={{ opacity: 1, x: 0 }} 
                                        exit={{ opacity: 0, x: -20 }} 
                                        transition={{ delay: i * 0.05 + 0.1 }} 
                                        onClick={() => { setPage(link.id); setMenuOpen(false); }} 
                                        className="group relative p-4 rounded-2xl hover:bg-white/5 transition-all duration-300 flex items-center gap-4 overflow-hidden w-full text-right"
                                    >
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${currentPage === link.id || link.id === 'contact' ? 'bg-accent text-white' : 'bg-white/5 text-zinc-500 group-hover:bg-white/10 group-hover:text-white'}`}>
                                            <Icon name={link.icon} size={20} />
                                        </div>
                                        <div className={`text-lg font-bold tracking-tight transition-all duration-300 ${currentPage === link.id ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`}>
                                            {link.label}
                                        </div>
                                        {currentPage === link.id && <div className="mr-auto w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]"></div>}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

// --- Pages ---

const HomePage = ({ t, setPage }) => {
    const stats = [
        { label: t.home.stats.speed, value: t.home.stats.speedVal, icon: "zap", color: "text-yellow-400" },
        { label: t.home.stats.sec, value: t.home.stats.secVal, icon: "shield-check", color: "text-green-400" },
        { label: t.home.stats.infra, value: t.home.stats.infraVal, icon: "cpu", color: "text-blue-400" },
        { label: t.home.stats.tech, value: t.home.stats.techVal, icon: "code-2", color: "text-accent" }
    ];

    return (
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-4">
            {/* Hero Section */}
            <div className="relative flex flex-col items-center text-center mb-32">
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -z-10 pointer-events-none animate-pulse-slow"></motion.div>
                
                <div className="relative z-10">
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-white/10 backdrop-blur-md mb-8 shadow-xl shadow-accent/5 animate-float">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                        </span>
                        <span className="text-xs font-bold text-zinc-300 tracking-wide">{t.home.badge}</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl font-black tracking-tight text-primary mb-6 leading-tight">
                        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>{t.home.heroTitle1}</motion.span> <br className="hidden md:block" />
                        <motion.span initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, type: "spring" }} className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-purple-500 to-blue-500 relative inline-block mt-2 pb-2">
                            {t.home.heroTitle2}
                            <svg className="absolute w-full h-4 -bottom-1 left-0 opacity-70" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="url(#gradient)" strokeWidth="3" fill="none" /><defs><linearGradient id="gradient" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#8b5cf6"/><stop offset="100%" stopColor="#3b82f6"/></linearGradient></defs></svg>
                        </motion.span>
                    </h1>

                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-lg md:text-2xl text-secondary max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                        {t.home.heroDesc}
                    </motion.p>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-20">
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setPage('contact')} className="min-w-[200px] px-8 py-5 bg-primary text-background rounded-2xl font-black text-xl shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center gap-3 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                            {t.home.cta} <Icon name="arrow-left" size={24} />
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.05, backgroundColor: "rgba(var(--bg-surface), 0.8)" }} whileTap={{ scale: 0.95 }} onClick={() => setPage('portfolio')} className="min-w-[180px] px-8 py-5 bg-surface border border-border text-primary rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 hover:border-primary/30">
                            {t.nav.portfolio}
                        </motion.button>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-float">
                        {stats.map((stat, i) => (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + (i * 0.1) }} key={i} className="p-5 rounded-2xl bg-surface/40 border border-white/5 backdrop-blur-sm flex flex-col items-center justify-center gap-3 hover:bg-surface/60 transition-colors cursor-default">
                                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${stat.color} shadow-inner`}><Icon name={stat.icon} size={24} /></div>
                                <div className="font-black text-primary text-base md:text-lg tracking-tight">{stat.value}</div>
                                <div className="text-xs font-bold text-secondary/70">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* About Us Section */}
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-40 relative"
            >
                <div className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="order-2 lg:order-1 relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-[2.5rem] rotate-3 blur-lg"></div>
                        <div className="bg-[#111] border border-white/10 rounded-[2.5rem] p-8 md:p-10 relative z-10 overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
                            
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            
                            <div className="font-mono text-sm md:text-base space-y-2 text-zinc-400" dir="ltr">
                                <div className="flex gap-2"><span className="text-accent">const</span> <span className="text-blue-400">WebMania</span> = <span className="text-yellow-400">{'{'}</span></div>
                                <div className="pl-6">mission: <span className="text-green-400">'Redefine the Web'</span>,</div>
                                <div className="pl-6">team: [<span className="text-orange-400">'Elite Devs'</span>, <span className="text-orange-400">'Creative Minds'</span>],</div>
                                <div className="pl-6">passion: <span className="text-purple-400">Infinity</span>,</div>
                                <div className="pl-6">status: <span className="text-green-400">'Building the Future'</span></div>
                                <div className="text-yellow-400">{'}'}</div>
                            </div>

                            <div className="mt-10 flex gap-4">
                                <div className="flex-1 bg-white/5 rounded-xl p-4 border border-white/5 hover:border-accent/50 transition-colors">
                                    <Icon name="code" className="text-accent mb-2" />
                                    <div className="text-xs text-zinc-500">Clean Code</div>
                                </div>
                                <div className="flex-1 bg-white/5 rounded-xl p-4 border border-white/5 hover:border-accent/50 transition-colors">
                                    <Icon name="zap" className="text-yellow-500 mb-2" />
                                    <div className="text-xs text-zinc-500">Performance</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="order-1 lg:order-2 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold border border-accent/20">
                            <Icon name="users" size={14} /> {t.home.aboutBadge}
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">
                            {t.home.aboutTitle}
                        </h2>
                        <p className="text-lg text-secondary leading-loose text-justify">
                            {t.home.aboutDesc}
                        </p>
                        <div className="pt-4">
                            <button onClick={() => setPage('contact')} className="group flex items-center gap-3 font-bold text-primary hover:text-accent transition-colors">
                                {t.home.aboutCta} <Icon name="arrow-left" className="group-hover:-translate-x-2 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Why WebMania Section */}
            <div className="mb-40">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-6xl font-black text-primary mb-6 tracking-tight">{t.home.whyTitle}</h2>
                    <p className="text-secondary text-xl max-w-2xl mx-auto">{t.home.whySubtitle}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {t.home.whyCards.map((item, i) => (
                        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} key={i}>
                            <SpotlightCard className="p-10 border-white/10 bg-gradient-to-br from-surface/50 to-surface/10 h-full group hover:border-accent/30 transition-colors" onClick={() => setPage('contact')}>
                                <div className="flex flex-col h-full">
                                    <div className={`w-16 h-16 bg-surface/20 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg shadow-black/5`}>
                                        <Icon name={["brain-circuit", "rocket", "search-check", "layers"][i]} size={32} />
                                    </div>
                                    <h3 className="text-2xl font-black text-primary mb-4 group-hover:text-accent transition-colors">{item.title}</h3>
                                    <p className="text-secondary text-lg leading-relaxed text-justify opacity-80 group-hover:opacity-100 transition-opacity">{item.desc}</p>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Portfolio Teaser */}
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-32">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                    <div>
                        <div className="text-accent font-bold mb-2 tracking-widest text-sm">PORTFOLIO</div>
                        <h2 className="text-4xl md:text-6xl font-black text-primary">{t.home.portfolioTitle}</h2>
                    </div>
                    <button onClick={() => setPage('portfolio')} className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:bg-surface transition-all group">
                        {t.home.portfolioBtn} <Icon name="arrow-left" className="group-hover:-translate-x-1 transition-transform" size={18} />
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
                    <motion.div whileHover={{ y: -10, rotateX: 2, scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} onClick={() => setPage('portfolio')} className="group relative h-[500px] rounded-[2rem] overflow-hidden cursor-pointer border border-white/5 shadow-2xl">
                        <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
                        <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-white border border-white/10">Real Estate</div>
                        <div className="absolute bottom-0 left-0 p-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="text-4xl font-black text-white mb-4">Modern Mansion</h3>
                            <p className="text-zinc-300 line-clamp-2 text-lg">Luxury Real Estate Platform</p>
                        </div>
                    </motion.div>
                    
                    <motion.div whileHover={{ y: -10, rotateX: 2, scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} onClick={() => setPage('portfolio')} className="group relative h-[500px] rounded-[2rem] overflow-hidden cursor-pointer border border-white/5 shadow-2xl md:mt-20">
                        <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
                        <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-white border border-white/10">NFT Marketplace</div>
                        <div className="absolute bottom-0 left-0 p-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <h3 className="text-4xl font-black text-white mb-4">Metaverse World</h3>
                            <p className="text-zinc-300 line-clamp-2 text-lg">NFT Trading Platform</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Templates Banner */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-32 relative overflow-hidden rounded-[2.5rem]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-black border border-white/10"></div>
                <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-accent/20 blur-[120px] rounded-full pointer-events-none"></div>
                
                <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 text-center md:text-right space-y-6">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-wider shadow-[0_0_10px_rgba(139,92,246,0.2)]">{t.home.templatesBadge}</div>
                        <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">{t.home.templatesTitle}</h2>
                        <p className="text-zinc-400 text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
                            {t.home.templatesDesc}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                            <button onClick={() => setPage('templates')} className="px-8 py-4 bg-white text-black rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-xl shadow-white/10 flex items-center justify-center gap-2">
                                {t.home.templatesBtn} <Icon name="layout-template" size={20} />
                            </button>
                            <div className="flex items-center justify-center gap-2 text-zinc-500 text-sm px-4">
                                <Icon name="check" size={16} className="text-green-500" /> {t.home.templatesNote}
                            </div>
                        </div>
                    </div>
                    
                    <div className="w-full md:w-2/5 relative perspective-[1000px]">
                        <div className="relative z-20 bg-zinc-900 rounded-2xl border border-white/10 p-2 transform rotate-y-[-12deg] rotate-x-[5deg] shadow-2xl hover:rotate-0 transition-transform duration-700 ease-out">
                            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600" className="rounded-xl w-full h-auto opacity-90" />
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const BlogPage = ({ t }) => {
    const [selectedPost, setSelectedPost] = useState(null);
    
    const posts = [
        { 
            id: 1, 
            title: "چرا استارتاپ‌های بزرگ از وردپرس فرار می‌کنند؟", 
            excerpt: "وردپرس عالی است اما نه برای همه. بررسی دلایل فنی مهاجرت دیجی‌کالا و اسنپ به سمت تکنولوژی‌های اختصاصی.", 
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000", 
            tags: ["Tech", "Next.js", "Scalability"], 
            readTime: "۶ دقیقه", 
            date: "۱۴۰۲/۱۰/۱۵",
            content: (
                <>
                    <p className="mb-6">در دنیای امروز، سرعت و مقیاس‌پذیری حرف اول را می‌زند. وردپرس به عنوان محبوب‌ترین سیستم مدیریت محتوا، گزینه‌ای فوق‌العاده برای سایت‌های خبری و شخصی است. اما وقتی صحبت از <span className="text-accent font-bold">ترافیک میلیونی</span> و <span className="text-accent font-bold">تراکنش‌های لحظه‌ای</span> می‌شود، معادلات تغییر می‌کند.</p>
                    <h3 className="text-2xl font-bold text-primary mb-4 mt-8">محدودیت‌های معماری Monolith</h3>
                    <p className="mb-6">وردپرس بر پایه معماری یکپارچه (Monolithic) بنا شده است. این یعنی فرانت‌اند و بک‌‌اند در هم تنیده هستند. در مقابل، معماری‌های مدرن مانند Headless که ما در وب‌مانیا استفاده می‌کنیم، این دو بخش را جدا کرده و اجازه می‌دهد هر کدام به صورت مستقل رشد کنند. این موضوع در اسکیل کردن پروژه‌ها حیاتی است.</p>
                    <h3 className="text-2xl font-bold text-primary mb-4 mt-8">امنیت و سرعت</h3>
                    <p className="mb-6">سایت‌های اختصاصی که با React و Next.js نوشته می‌شوند، به دلیل عدم استفاده از پلاگین‌های آماده، حفره‌های امنیتی بسیار کمتری دارند. همچنین تکنیک‌هایی مثل SSR (رندر سمت سرور) باعث می‌شود گوگل عاشق سایت شما شود.</p>
                    <div className="bg-accent/10 border-r-4 border-accent p-4 rounded-l-lg my-8">
                        <p className="font-bold text-accent">نکته کلیدی:</p>
                        <p className="text-sm mt-1">هزینه نگهداری یک سایت وردپرسی در مقیاس بالا، معمولاً ۳ برابر بیشتر از یک سایت اختصاصی بهینه شده است.</p>
                    </div>
                </>
            )
        },
        { 
            id: 2, 
            title: "PWA: پایان دوران اپلیکیشن‌های Native؟", 
            excerpt: "با وب اپلیکیشن‌های پیشرونده، بدون پرداخت ۳۰٪ کمیسیون به اپل و گوگل، روی گوشی کاربر نصب شوید.", 
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000", 
            tags: ["PWA", "Mobile", "App"], 
            readTime: "۴ دقیقه", 
            date: "۱۴۰۲/۰۹/۲۲",
            content: (
                <>
                    <p className="mb-6">توسعه اپلیکیشن موبایل گران است. شما نیاز به دو تیم مجزا برای Android و iOS دارید. اما <span className="text-neon font-bold">PWA (Progressive Web App)</span> بازی را عوض کرده است.</p>
                    <h3 className="text-2xl font-bold text-primary mb-4 mt-8">چرا PWA؟</h3>
                    <ul className="list-disc list-inside space-y-2 mb-6 marker:text-accent">
                        <li>هزینه توسعه یک‌سوم اپلیکیشن‌های بومی</li>
                        <li>بدون نیاز به انتشار در اپ استور و کافه بازار</li>
                        <li>قابلیت ارسال نوتیفیکیشن (Push Notification)</li>
                        <li>کارکرد در حالت آفلاین</li>
                    </ul>
                    <p className="mb-6">شرکت‌های بزرگی مثل توییتر (X)، اسنپ و پینترست به سمت PWA حرکت کرده‌اند. در وب‌مانیا، ما سایت شما را به گونه‌ای طراحی می‌کنیم که دقیقاً حس یک اپلیکیشن موبایل را به کاربر منتقل کند.</p>
                </>
            )
        },
        { 
            id: 3, 
            title: "سئو تکنیکال ۱۴۰۳: Core Web Vitals چیست؟", 
            excerpt: "گوگل دیگر به کلمات کلیدی اهمیت نمی‌دهد. سرعت لود و تجربه کاربری (UX) فاکتورهای جدید رتبه‌بندی هستند.", 
            image: "https://images.unsplash.com/photo-1572177812156-58036aae439c?q=80&w=1000", 
            tags: ["SEO", "Google", "Performance"], 
            readTime: "۸ دقیقه", 
            date: "۱۴۰۲/۰۸/۱۰",
            content: (
                <>
                    <p className="mb-6">الگوریتم‌های گوگل هوشمندتر شده‌اند. امروزه فقط محتوا پادشاه نیست؛ بلکه <span className="text-accent font-bold">نحوه ارائه محتوا</span> ملکه است! فاکتورهای حیاتی وب (Core Web Vitals) معیارهایی هستند که گوگل برای سنجش سلامت فنی سایت شما استفاده می‌کند.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
                        <div className="bg-surface p-4 rounded-xl border border-border">
                            <div className="text-accent font-bold mb-2">LCP</div>
                            <div className="text-xs text-secondary">سرعت بارگذاری بزرگترین المان صفحه. باید زیر ۲.۵ ثانیه باشد.</div>
                        </div>
                        <div className="bg-surface p-4 rounded-xl border border-border">
                            <div className="text-accent font-bold mb-2">FID</div>
                            <div className="text-xs text-secondary">زمان پاسخگویی به اولین تعامل کاربر. باید زیر ۱۰۰ میلی‌ثانیه باشد.</div>
                        </div>
                        <div className="bg-surface p-4 rounded-xl border border-border">
                            <div className="text-accent font-bold mb-2">CLS</div>
                            <div className="text-xs text-secondary">ثبات تصویری و عدم پرش المان‌ها هنگام لود.</div>
                        </div>
                    </div>
                    <p className="mb-6">ما در وب‌مانیا با استفاده از Next.js تمام این پارامترها را به صورت پیش‌فرض روی سبز (Excellent) تنظیم می‌کنیم.</p>
                </>
            )
        },
        { 
            id: 4, 
            title: "روانشناسی رنگ در طراحی رابط کاربری (UI)", 
            excerpt: "چگونه رنگ بنفش اعتماد می‌سازد و رنگ نارنجی دکمه خرید را جذاب‌تر می‌کند؟ علم نورومارکتینگ در طراحی وب.", 
            image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000", 
            tags: ["UI/UX", "Design", "Psychology"], 
            readTime: "۵ دقیقه", 
            date: "۱۴۰۲/۰۷/۱۲",
            content: (
                <>
                    <p className="mb-6">رنگ‌ها فقط برای زیبایی نیستند؛ آن‌ها ابزارهای قدرتمندی برای هدایت ناخودآگاه کاربر هستند. تحقیقات نشان می‌دهد ۸۵٪ از خریداران، رنگ را دلیل اصلی خرید یک محصول می‌دانند.</p>
                    <h3 className="text-2xl font-bold text-primary mb-4 mt-8">معنای رنگ‌ها در وب فارسی</h3>
                    <p className="mb-6">در فرهنگ ایران، رنگ‌هایی مثل فیروزه‌ای و طلایی جایگاه خاصی دارند. اما در طراحی مدرن:</p>
                    <ul className="space-y-2 mb-6">
                        <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-blue-500"></span> <span>آبی: اعتماد و امنیت (مناسب بانک‌ها)</span></li>
                        <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500"></span> <span>قرمز: هیجان و تخفیف (مناسب دکمه‌های CTA)</span></li>
                        <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-purple-500"></span> <span>بنفش: خلاقیت و لوکس بودن (برندینگ وب‌مانیا)</span></li>
                    </ul>
                </>
            )
        }
    ];

    if (selectedPost) {
        return (
            <div className="max-w-5xl mx-auto pt-32 pb-20 px-4">
                <button onClick={() => setSelectedPost(null)} className="mb-8 flex items-center gap-2 text-secondary hover:text-primary transition-colors group font-bold px-4 py-2 rounded-full bg-surface border border-border">
                    <Icon name="arrow-right" className="group-hover:translate-x-1 transition-transform" size={20} /> {t.blog.back}
                </button>
                
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-surface/30 backdrop-blur-md border border-border rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <div className="h-[300px] md:h-[500px] relative">
                        <img src={selectedPost.image} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent"></div>
                        <div className="absolute bottom-0 right-0 p-8 md:p-16 w-full">
                            <div className="flex gap-2 mb-4">
                                {selectedPost.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 rounded-full bg-accent text-white text-xs font-bold shadow-lg shadow-accent/20">{tag}</span>
                                ))}
                            </div>
                            <h1 className="text-3xl md:text-5xl font-black text-primary mb-4 leading-tight drop-shadow-lg">{selectedPost.title}</h1>
                            <div className="flex items-center gap-4 text-sm font-bold text-primary/80">
                                <span className="flex items-center gap-1 bg-surface/50 px-3 py-1 rounded-full backdrop-blur-sm"><Icon name="clock" size={14} /> {selectedPost.readTime} مطالعه</span>
                                <span className="flex items-center gap-1 bg-surface/50 px-3 py-1 rounded-full backdrop-blur-sm"><Icon name="calendar" size={14} /> {selectedPost.date}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="p-8 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-8">
                            <article className="font-persian text-lg leading-[2.2] text-secondary text-justify font-light space-y-6">
                                {selectedPost.content}
                            </article>
                        </div>
                        <div className="lg:col-span-4 space-y-8">
                            <div className="p-6 rounded-3xl bg-surface border border-border sticky top-32">
                                <h4 className="font-bold text-primary mb-4 flex items-center gap-2"><Icon name="share-2" size={18} /> اشتراک گذاری</h4>
                                <div className="flex gap-2">
                                    <button className="flex-1 py-3 rounded-xl bg-blue-500 text-white flex items-center justify-center hover:scale-105 transition-transform"><Icon name="twitter" size={18} /></button>
                                    <button className="flex-1 py-3 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:scale-105 transition-transform"><Icon name="linkedin" size={18} /></button>
                                    <button className="flex-1 py-3 rounded-xl bg-pink-600 text-white flex items-center justify-center hover:scale-105 transition-transform"><Icon name="instagram" size={18} /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-4">
            <div className="text-center mb-16 relative">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/50 relative z-10">{t.blog.title}</motion.h1>
                <p className="text-secondary max-w-xl mx-auto text-lg font-light relative z-10">{t.blog.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {posts.map((post, index) => (
                    <motion.div key={post.id} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} onClick={() => setSelectedPost(post)}>
                        <SpotlightCard className="h-full flex flex-col p-0 overflow-hidden border-white/10 bg-zinc-900/50 hover:border-accent/50 transition-colors duration-500 group cursor-pointer">
                            <div className="relative h-64 overflow-hidden">
                                <img loading="lazy" src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                                <div className="absolute top-4 right-4 flex gap-2">{post.tags.map(tag => (<span key={tag} className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-bold text-accent uppercase tracking-wider">{tag}</span>))}</div>
                            </div>
                            <div className="p-8 flex flex-col flex-1 relative">
                                <div className="flex items-center justify-between text-xs text-zinc-500 mb-4 font-mono"><span className="flex items-center gap-1"><Icon name="clock" size={12} /> {post.readTime}</span><span>{post.date}</span></div>
                                <h2 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-accent transition-colors">{post.title}</h2>
                                <p className="text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-3 text-justify">{post.excerpt}</p>
                                <div className="mt-auto pt-6 border-t border-white/5 flex justify-between items-center">
                                    <span className="text-sm font-bold text-white flex items-center gap-2 group/btn">{t.blog.readArticle}<span className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center transition-transform group-hover/btn:-translate-x-2"><Icon name="arrow-left" size={14} /></span></span>
                                </div>
                            </div>
                        </SpotlightCard>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

const PortfolioPage = ({ t }) => {
    const [filter, setFilter] = useState('all');
    const items = [];
    const filteredItems = filter === 'all' ? items : items.filter(i => i.category === filter);

    return (
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-4">
            <div className="text-center mb-12"><h1 className="text-4xl font-black mb-4 text-primary">{t.portfolio.title}</h1><p className="text-secondary">{t.portfolio.subtitle}</p></div>
            <div className="flex flex-wrap justify-center gap-2 mb-10">
                {[
                    { id: 'all', label: t.portfolio.filters.all },
                    { id: 'shop', label: t.portfolio.filters.shop },
                    { id: 'landing', label: t.portfolio.filters.landing },
                    { id: 'web3', label: t.portfolio.filters.web3 },
                    { id: 'saas', label: t.portfolio.filters.saas }
                ].map(cat => (
                    <button key={cat.id} onClick={() => setFilter(cat.id)} className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${filter === cat.id ? 'bg-primary text-background border-primary' : 'bg-surface text-secondary border-border hover:border-primary/50'}`}>{cat.label}</button>
                ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode='popLayout'>
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <motion.a key={item.id} href={item.link} target="_blank" layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }} className="group relative h-80 overflow-hidden rounded-2xl cursor-pointer block">
                                <SpotlightCard className="h-full p-0 border-none">
                                    <img loading="lazy" src={item.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity" />
                                    <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300"><Icon name="external-link" size={18} /></div>
                                    <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <span className="text-accent text-xs font-bold uppercase tracking-wider mb-2 block">{item.tag}</span>
                                        <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                                    </div>
                                </SpotlightCard>
                            </motion.a>
                        ))
                    ) : (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 opacity-50">
                            <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mb-4 text-secondary">
                                <Icon name="folder-open" size={40} />
                            </div>
                            <h3 className="text-xl font-bold text-secondary">هنوز نمونه‌کاری ثبت نشده است</h3>
                            <p className="text-sm text-zinc-500 mt-2">به زودی پروژه‌های جدید اضافه خواهند شد...</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const TemplatePreview = ({ template, onClose, t }) => {
    const [device, setDevice] = useState('desktop');
    
    // Use Portal or ensure high z-index and fixed positioning outside main flow
    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-[9999] bg-background flex flex-col animate-in fade-in duration-300">
            <div className="h-16 border-b border-border bg-surface flex items-center justify-between px-4 shrink-0 relative z-20">
                <div className="flex items-center gap-4">
                    <button onClick={onClose} className="flex items-center gap-2 text-secondary hover:text-primary transition-colors font-bold">
                        <Icon name="x" size={20} /> {t.preview.close}
                    </button>
                    <span className="w-px h-6 bg-border"></span>
                    <span className="font-bold text-primary hidden md:block">{template.title}</span>
                </div>
                
                <div className="flex items-center gap-2 bg-card border border-border rounded-lg p-1">
                    <button onClick={() => setDevice('desktop')} className={`p-2 rounded-md transition-colors ${device === 'desktop' ? 'bg-primary text-background' : 'text-secondary hover:text-primary'}`}><Icon name="monitor" size={20} /></button>
                    <button onClick={() => setDevice('tablet')} className={`p-2 rounded-md transition-colors ${device === 'tablet' ? 'bg-primary text-background' : 'text-secondary hover:text-primary'}`}><Icon name="tablet" size={20} /></button>
                    <button onClick={() => setDevice('mobile')} className={`p-2 rounded-md transition-colors ${device === 'mobile' ? 'bg-primary text-background' : 'text-secondary hover:text-primary'}`}><Icon name="smartphone" size={20} /></button>
                </div>

                <a href="https://t.me/+989934686048" target="_blank" className="px-6 py-2 bg-accent text-white rounded-lg font-bold shadow-lg shadow-accent/20 hover:scale-105 transition-transform">{t.templates.buy}</a>
            </div>
            
            <div className="flex-1 bg-zinc-900/50 overflow-hidden flex items-center justify-center p-4 relative">
                 <div className={`iframe-container bg-white h-full rounded-lg overflow-hidden border-4 border-zinc-800 relative shadow-2xl transition-all duration-500 ${device === 'mobile' ? 'w-[375px]' : device === 'tablet' ? 'w-[768px]' : 'w-full max-w-full'}`}>
                    <iframe src={template.link} className="w-full h-full bg-white" title="Template Preview"></iframe>
                    {device !== 'desktop' && <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-300 rounded-full opacity-50 pointer-events-none"></div>}
                 </div>
            </div>
        </div>,
        document.body
    )
}

const TemplatesPage = ({ t, onPreview }) => {
    const [filter, setFilter] = useState('all');
    const [selectedTemplate, setSelectedTemplate] = useState(null);

    const templates = [
        { id: 1, category: 'shop', title: "قالب فروشگاهی", price: "4,500,000", rawPrice: 4500000, desc: "قالب فروشگاهی حرفه‌ای مشابه دیجی‌کالا با پنل مدیریت اختصاصی.", image: "https://images.unsplash.com/photo-1472851294608-415522f96318?w=800&q=80", link: "https://webmaniastudio.github.io/shop/", features: ["Next.js 14", "درگاه پرداخت", "پنل مدیریت"] },
        { id: 2, category: 'startup', title: "قالب رستوران", price: "3,900,000", rawPrice: 3900000, desc: "مناسب برای رستوران‌ها و کافه‌ها با قابلیت منوی دیجیتال و رزرو.", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", link: "https://webmaniastudio.github.io/restaurant/", features: ["رزرو آنلاین", "منوی دیجیتال", "گالری تصاویر"] },
        { id: 3, category: 'personal', title: "پورتفولیو شخصی", price: "2,500,000", rawPrice: 2500000, desc: "ویژه فریلنسرها، طراحان و برنامه نویسان برای نمایش رزومه.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80", link: "https://webmaniastudio.github.io/folio/", features: ["تم دارک/لایت", "وبلاگ", "فرم تماس"] },
        { id: 4, category: 'startup', title: "آموزش آنلاین", price: "5,500,000", rawPrice: 5500000, desc: "پلتفرم آموزشی کامل با قابلیت برگزاری دوره‌های آنلاین و آزمون.", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80", link: "https://webmaniastudio.github.io/training/", features: ["پنل دانشجو", "آزمون آنلاین", "پخش ویدیو"] },
        { id: 5, category: 'startup', title: "گردشگری و سفر", price: "4,200,000", rawPrice: 4200000, desc: "مناسب آژانس‌های مسافرتی و تورهای گردشگری برای معرفی مقاصد.", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80", link: "https://webmaniastudio.github.io/tourism/", features: ["رزرو تور", "معرفی مقاصد", "جستجوی پیشرفته"] },
        { id: 6, category: 'startup', title: "لندینگ محصول", price: "2,000,000", rawPrice: 2000000, desc: "لندینگ پیج اختصاصی برای معرفی محصول، اپلیکیشن یا خدمات.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", link: "https://webmaniastudio.github.io/landing/landing.html", features: ["انیمیشن جذاب", "سرعت بالا", "سئو عالی"] },
        { id: 7, category: 'startup', title: "قالب شرکتی", price: "3,500,000", rawPrice: 3500000, desc: "وب‌سایت رسمی و شیک برای شرکت‌ها، سازمان‌ها و استارتاپ‌ها.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", link: "https://webmaniastudio.github.io/company/", features: ["معرفی تیم", "خدمات ما", "چند زبانه"] },
        { id: 8, category: 'personal', title: "مجله خبری", price: "3,000,000", rawPrice: 3000000, desc: "قالب وبلاگ و مجله اینترنتی مدرن برای انتشار محتوا.", image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80", link: "https://webmaniastudio.github.io/magazine/magazine.html", features: ["دسته‌بندی", "نویسندگان", "اشتراک خبرنامه"] },
    ];

    const filteredTemplates = filter === 'all' ? templates : templates.filter(t => t.category === filter);

    if (selectedTemplate) {
        return (
            <div className="max-w-6xl mx-auto pt-32 pb-20 px-4 min-h-screen">
                <button onClick={() => setSelectedTemplate(null)} className="mb-8 flex items-center gap-2 text-secondary hover:text-primary transition-colors">
                    <Icon name="arrow-right" size={20} /> {t.templates.back}
                </button>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[400px] lg:h-[600px] group">
                        <img src={selectedTemplate.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <button onClick={() => onPreview(selectedTemplate)} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 border border-white/30">
                            <Icon name="eye" size={32} />
                        </button>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 text-xs font-bold">{selectedTemplate.category.toUpperCase()}</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-primary mb-4">{selectedTemplate.title}</h1>
                            <p className="text-lg text-secondary leading-relaxed">{selectedTemplate.desc}</p>
                        </div>
                        
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-primary">Features</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {selectedTemplate.features.map(f => (
                                    <div key={f} className="flex items-center gap-2 text-secondary">
                                        <Icon name="check-circle" size={16} className="text-green-500" />
                                        <span className="text-sm">{f}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl bg-surface/50 border border-white/10 backdrop-blur-sm">
                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <div className="text-3xl font-black text-primary">{selectedTemplate.price} <span className="text-sm text-secondary">{t.templates.currency}</span></div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button className="flex-1 py-4 rounded-xl bg-primary text-background font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-primary/20">{t.templates.buy}</button>
                                <button onClick={() => onPreview(selectedTemplate)} className="px-6 py-4 rounded-xl bg-surface border border-border text-primary font-bold hover:bg-surface/80 transition-colors flex items-center justify-center gap-2"><Icon name="monitor" /> {t.templates.preview}</button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-4 min-h-screen">
             <div className="relative mb-16 text-center">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block mb-4 px-4 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-bold tracking-wider">{t.templates.ready}</motion.div>
                <h1 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary/50 tracking-tight">{t.templates.title}</h1>
                <p className="text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">{t.templates.subtitle}</p>
            </div>

             <div className="flex flex-wrap justify-center gap-3 mb-12">
                {[
                    { id: 'all', label: t.templates.filters.all, icon: 'grid' },
                    { id: 'shop', label: t.templates.filters.shop, icon: 'shopping-bag' },
                    { id: 'startup', label: t.templates.filters.startup, icon: 'rocket' },
                    { id: 'personal', label: t.templates.filters.personal, icon: 'user' }
                ].map(cat => (
                    <button 
                        key={cat.id} 
                        onClick={() => setFilter(cat.id)} 
                        className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all flex items-center gap-2 relative overflow-hidden group ${filter === cat.id ? 'bg-accent text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]' : 'bg-surface border border-border text-secondary hover:border-accent/50 hover:text-primary'}`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000`} />
                        <Icon name={cat.icon} size={18} />
                        {cat.label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode='popLayout'>
                     {filteredTemplates.map((item, i) => (
                        <motion.div 
                            key={item.id} 
                            layout 
                            initial={{ opacity: 0, scale: 0.9 }} 
                            animate={{ opacity: 1, scale: 1 }} 
                            exit={{ opacity: 0, scale: 0.9 }} 
                            transition={{ delay: i * 0.1 }}
                            onClick={() => setSelectedTemplate(item)}
                            className="cursor-pointer"
                        >
                            <div className="group h-full bg-surface/50 backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden hover:border-accent/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:-translate-y-2 flex flex-col relative">
                                <div className="relative h-64 overflow-hidden">
                                    <img loading="lazy" src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent opacity-90" />
                                    <div className="absolute top-4 right-4">
                                        <span className="px-3 py-1 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-xs font-bold text-white flex items-center gap-1 shadow-lg">
                                            {item.category === 'shop' ? 'Store' : item.category === 'startup' ? 'Business' : 'Personal'}
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="p-6 pt-4 flex flex-col flex-1 relative">
                                    <h3 className="text-2xl font-black text-primary mb-2 group-hover:text-accent transition-colors">{item.title}</h3>
                                    <p className="text-sm text-secondary leading-relaxed line-clamp-2 mb-4">{item.desc}</p>
                                    
                                    <div className="mt-auto flex items-end justify-between border-t border-white/5 pt-4">
                                        <div>
                                            <div className="text-lg font-black text-primary flex items-baseline gap-1">
                                                {item.price} 
                                                <span className="text-xs font-medium text-secondary">{t.templates.currency}</span>
                                            </div>
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                                            <Icon name="arrow-left" size={20} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

const ServicesPage = ({ t }) => {
    return (
        <div className="max-w-6xl mx-auto pt-32 pb-20 px-4">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-black text-primary mb-6">{t.services.title}</h1>
                <p className="text-secondary text-xl max-w-3xl mx-auto leading-relaxed">
                    {t.services.subtitle}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {t.services.items.map((service, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <SpotlightCard className="h-full p-8 hover:border-accent/50 transition-colors">
                            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                                <Icon name={['smartphone', 'cpu', 'palette', 'search-check'][i]} size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                            <p className="text-secondary text-lg leading-relaxed mb-6 text-justify">{service.desc}</p>
                            <div className="space-y-3">
                                {service.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-sm font-medium text-primary/80">
                                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </SpotlightCard>
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 p-10 rounded-3xl bg-gradient-to-r from-accent to-blue-600 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-4">{t.services.consultTitle}</h2>
                    <p className="text-white/90 mb-8 text-lg">{t.services.consultDesc}</p>
                    <button onClick={() => window.location.hash = '#contact'} className="px-8 py-4 bg-white text-accent rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-xl">{t.services.consultBtn}</button>
                </div>
            </div>
        </div>
    );
}

const ContactPage = ({ t }) => {
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({ name: '', phone: '', business: 'startup', description: '', budget: '', idea: '' });

    const isStepValid = () => {
        if (step === 0) return formData.name.length > 2 && formData.phone.length > 9;
        if (step === 1) return formData.description.length > 10;
        if (step === 2) return formData.budget !== '';
        if (step === 3) return formData.idea.length > 10;
        return false;
    };
    const handleNext = () => { if (!isStepValid()) return alert("لطفا تمام فیلدها را به درستی پر کنید"); if (step < 3) setStep(step + 1); else handleSubmit(); };
    
    const handleSubmit = async () => { 
        setLoading(true); 
        try {
            const res = await fetch(`${API_URL}?action=save_collaboration`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.success) {
                setSuccess(true);
            } else {
                alert("خطا در ارسال اطلاعات. لطفا دوباره تلاش کنید.");
            }
        } catch (error) {
            alert("خطا در برقراری ارتباط با سرور.");
        }
        setLoading(false);
    };

    return (
        <div className="max-w-4xl mx-auto pt-32 pb-20 px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h1 className="text-5xl font-black mb-6 text-primary">{t.contact.title}</h1>
                    <p className="text-secondary mb-8 text-lg leading-relaxed">{t.contact.subtitle}</p>
                    <div className="space-y-4"><div className="p-4 rounded-2xl bg-surface border border-border flex gap-4 items-center"><div className="bg-accent/20 p-3 rounded-full text-accent"><Icon name="clock" /></div><div><div className="font-bold text-primary">{t.contact.hours}</div><div className="text-secondary text-sm">{t.contact.hoursVal}</div></div></div></div>
                </div>
                <SpotlightCard className="p-8 bg-card/80 backdrop-blur-xl border-border">
                    {success ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mb-4"><Icon name="check" size={40} /></motion.div>
                            <h3 className="text-2xl font-bold text-primary mb-2">{t.contact.success}</h3>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col">
                            <div className="flex gap-2 mb-8">{[0, 1, 2, 3].map(i => (<div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? 'bg-accent' : 'bg-border'}`} />))}</div>
                            <div className="flex-1">
                                <AnimatePresence mode="wait">
                                    <motion.div key={step} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-4">
                                        <h3 className="text-xl font-bold text-primary mb-4">{t.contact.steps[step]}</h3>
                                        {step === 0 && (
                                            <>
                                                <input 
                                                    value={formData.name} 
                                                    onChange={e => setFormData({...formData, name: e.target.value})} 
                                                    type="text" 
                                                    placeholder={t.contact.placeholders.name} 
                                                    className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent focus:outline-none transition-colors placeholder:text-secondary/50 text-right" 
                                                />
                                                <input 
                                                    value={formData.phone} 
                                                    onChange={e => setFormData({...formData, phone: e.target.value})} 
                                                    type="tel" 
                                                    placeholder={t.contact.placeholders.phone} 
                                                    className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent focus:outline-none transition-colors placeholder:text-secondary/50 text-right" 
                                                    dir="rtl"
                                                />
                                            </>
                                        )}
                                        {step === 1 && (<><select value={formData.business} onChange={e => setFormData({...formData, business: e.target.value})} className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent focus:outline-none transition-colors"><option value="startup">Startup</option><option value="shop">Shop</option><option value="company">Company</option><option value="personal">Personal</option></select><textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows="3" placeholder={t.contact.placeholders.desc} className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent focus:outline-none transition-colors placeholder:text-secondary/50"></textarea></>)}
                                        {step === 2 && (<div className="grid grid-cols-1 gap-3">{t.contact.budget.map(b => (<button key={b} onClick={() => setFormData({...formData, budget: b})} className={`p-4 rounded-xl border text-right font-medium transition-all ${formData.budget === b ? 'border-accent bg-accent/10 text-accent' : 'border-border text-primary hover:border-accent/50'}`}>{b}</button>))}</div>)}
                                        {step === 3 && (<textarea value={formData.idea} onChange={e => setFormData({...formData, idea: e.target.value})} rows="5" placeholder={t.contact.placeholders.idea} className="w-full bg-surface border border-border rounded-xl p-4 text-primary focus:border-accent focus:outline-none transition-colors placeholder:text-secondary/50"></textarea>)}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                            <button onClick={handleNext} disabled={loading} className={`w-full mt-8 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${!isStepValid() ? 'bg-surface text-secondary cursor-not-allowed' : 'bg-primary text-background hover:scale-[1.02]'}`}>{loading ? <Icon name="loader-2" className="animate-spin" /> : (step === 3 ? t.contact.send : t.contact.next)}</button>
                        </div>
                    )}
                </SpotlightCard>
            </div>
        </div>
    );
};

const SupportWidget = ({ t }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState('register');
    const [userData, setUserData] = useState({ name: '', phone: '' });
    const [messages, setMessages] = useState([{ id: 1, text: 'سلام! 👋\nبه وب‌مانیا خوش اومدی.\nچطور میتونم کمکت کنم؟', isUser: false, time: 'الان' }]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); };
    useEffect(() => { scrollToBottom(); }, [messages, isOpen, step]);
    const handleRegister = () => { if (userData.name && userData.phone.length >= 10) { setStep('chat'); } };
    const handleSend = () => {
        if (!inputText.trim()) return;
        const newMsg = { id: Date.now(), text: inputText, isUser: true, time: new Date().toLocaleTimeString('fa-IR', {hour: '2-digit', minute:'2-digit'}) };
        setMessages(prev => [...prev, newMsg]); setInputText(''); setIsTyping(true);
        setTimeout(() => { setIsTyping(false); setMessages(prev => [...prev, { id: Date.now() + 1, text: 'پیام شما دریافت شد. کارشناسان فنی ما به زودی پاسخ میدن. لطفا منتظر بمونید...', isUser: false, time: new Date().toLocaleTimeString('fa-IR', {hour: '2-digit', minute:'2-digit'}) }]); }, 2000);
    };
    return (
        <div className="fixed bottom-6 left-6 z-[50] flex flex-col items-start gap-4" dir="ltr">
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.5, x: -20, y: 20 }} 
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }} 
                        exit={{ opacity: 0, scale: 0.5, x: -20, y: 20 }} 
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="w-[350px] max-w-[calc(100vw-48px)] h-[500px] max-h-[calc(100dvh-100px)] bg-surface border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-2 font-persian origin-bottom-left"
                    >
                        <div className="bg-accent p-4 flex items-center justify-between text-white shrink-0 relative overflow-hidden" dir="rtl">
                            <div className="absolute inset-0 bg-gradient-to-r from-accent to-purple-600"></div>
                            <div className="relative z-10 flex items-center gap-3"><div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"><Icon name="headset" size={20} /></div><div><div className="font-bold">پشتیبانی وب‌مانیا</div><div className="text-xs opacity-90 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>آنلاین</div></div></div>
                            <button onClick={() => setIsOpen(false)} className="relative z-10 text-white/80 hover:text-white"><Icon name="x" size={20} /></button>
                        </div>
                        <div className="flex-1 overflow-y-auto bg-[#0f0f0f] relative flex flex-col" dir="rtl">
                            <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                            {step === 'register' ? (
                                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10">
                                    <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent"><Icon name="user-circle-2" size={40} /></div>
                                    <h3 className="text-lg font-bold text-primary mb-2">شروع گفتگو</h3><p className="text-secondary text-sm mb-6">برای ارتباط با پشتیبانی، لطفا مشخصات خود را وارد کنید.</p>
                                    <div className="w-full space-y-3"><input type="text" placeholder="نام و نام خانوادگی" value={userData.name} onChange={e => setUserData({...userData, name: e.target.value})} className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:border-accent outline-none text-right" /><input type="tel" placeholder="شماره موبایل" value={userData.phone} onChange={e => setUserData({...userData, phone: e.target.value})} className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm focus:border-accent outline-none text-right dir-rtl" style={{ direction: 'rtl' }} /><button onClick={handleRegister} disabled={!userData.name || userData.phone.length < 10} className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${userData.name && userData.phone.length >= 10 ? 'bg-accent text-white hover:bg-accent/90' : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'}`}>شروع چت <Icon name="arrow-left" size={16} /></button></div>
                                </div>
                            ) : (
                                <div className="flex-1 p-4 space-y-4 z-10 flex flex-col">
                                    {messages.map((msg) => (
                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={msg.id} className={`flex ${msg.isUser ? 'justify-start' : 'justify-end'}`}>
                                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${msg.isUser ? 'bg-accent text-white rounded-tr-sm' : 'bg-zinc-800 text-zinc-200 rounded-tl-sm'}`}>{msg.text}<div className={`text-[10px] mt-1 opacity-60 ${msg.isUser ? 'text-left' : 'text-right'}`}>{msg.time}</div></div>
                                        </motion.div>
                                    ))}
                                    {isTyping && (<div className="flex justify-end"><div className="bg-zinc-800 p-3 rounded-2xl rounded-tl-sm flex gap-1"><span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"></span><span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span><span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span></div></div>)}
                                    <div ref={messagesEndRef} />
                                </div>
                            )}
                        </div>
                        {step === 'chat' && (<div className="p-3 bg-surface border-t border-border flex items-center gap-2 shrink-0" dir="rtl"><button className="p-2 text-secondary hover:text-accent transition-colors"><Icon name="paperclip" size={20} /></button><input type="text" value={inputText} onChange={e => setInputText(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="پیام خود را بنویسید..." className="flex-1 bg-zinc-900 border-none rounded-xl px-3 py-2 text-sm focus:ring-1 focus:ring-accent outline-none text-right" />{inputText ? (<button onClick={handleSend} className="p-2 bg-accent text-white rounded-full hover:scale-110 transition-transform"><Icon name="send" size={18} /></button>) : (<button className="p-2 text-secondary hover:text-accent transition-colors"><Icon name="mic" size={20} /></button>)}</div>)}
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)} 
                className="group relative w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-lg shadow-accent/40 z-50 cursor-pointer"
            >
                <span className="absolute inset-0 rounded-full border-2 border-accent animate-ping opacity-75 pointer-events-none"></span>
                <div className="transition-transform duration-300 group-hover:rotate-12">
                    {isOpen ? <Icon name="x" size={28} /> : <Icon name="message-circle" size={28} />}
                </div>
            </motion.button>
        </div>
    );
};

const App = () => {
    const [loading, setLoading] = useState(true);
    const [lang, setLang] = useState('fa');
    const [theme, setTheme] = useState('dark');
    const [page, setPage] = useState('home');
    const [previewTemplate, setPreviewTemplate] = useState(null);

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
        root.dir = lang === 'fa' ? 'rtl' : 'ltr';
        root.lang = lang;
    }, [theme, lang]);

    useEffect(() => { if(window.lucide) window.lucide.createIcons(); });
    const t = translations[lang];

    return (
        <div className="min-h-screen bg-background text-primary font-persian selection:bg-accent selection:text-white transition-colors duration-300 flex flex-col">
            <div className="fixed inset-0 z-0 bg-grid-pattern opacity-30 pointer-events-none"></div>
            <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
            <div className="fixed bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            
            <AnimatePresence>{loading && <IntroOverlay onComplete={() => setLoading(false)} />}</AnimatePresence>
            
            {!loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10 flex flex-col min-h-screen">
                    {!previewTemplate && (
                        <Navbar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} currentPage={page} setPage={setPage} t={t} />
                    )}
                    
                    <main className="flex-grow">
                        {previewTemplate ? (
                            <TemplatePreview template={previewTemplate} onClose={() => setPreviewTemplate(null)} t={t} />
                        ) : (
                            <AnimatePresence mode="wait">
                                <motion.div key={page} initial={{ opacity: 0, y: 20, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(10px)" }} transition={{ duration: 0.3, ease: "easeOut" }}>
                                    {page === 'home' && <HomePage t={t} setPage={setPage} />}
                                    {page === 'contact' && <ContactPage t={t} />}
                                    {page === 'portfolio' && <PortfolioPage t={t} />}
                                    {page === 'templates' && <TemplatesPage t={t} onPreview={setPreviewTemplate} />}
                                    {page === 'blog' && <BlogPage t={t} />}
                                    {page === 'services' && <ServicesPage t={t} />}
                                </motion.div>
                            </AnimatePresence>
                        )}
                    </main>

                    {!previewTemplate && (
                        <>
                            <SupportWidget t={t} />
                            <MinimalFooter t={t} setPage={setPage} />
                        </>
                    )}
                </motion.div>
            )}
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
