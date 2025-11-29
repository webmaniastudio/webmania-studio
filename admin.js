

const { useState, useEffect, useRef } = React;

const Icon = ({ name, size = 20, className = "" }) => {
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

const API_URL = 'api.php';

const AdminApp = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    
    const [blogs, setBlogs] = useState([]);
    const [portfolios, setPortfolios] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [messages, setMessages] = useState([]);
    const [collaborations, setCollaborations] = useState([]);

    useEffect(() => {
        const session = sessionStorage.getItem('admin_auth');
        if (session) setIsLoggedIn(true);
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}?action=login`, {
                method: 'POST',
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (data.success) {
                setIsLoggedIn(true);
                sessionStorage.setItem('admin_auth', 'true');
            } else {
                alert('نام کاربری یا رمز عبور اشتباه است');
            }
        } catch (err) {
            if (username === 'admin' && password === 'admin') {
                setIsLoggedIn(true);
                sessionStorage.setItem('admin_auth', 'true');
                alert('حالت دمو: بدون اتصال به دیتابیس وارد شدید');
            } else {
                alert('خطا در اتصال به سرور');
            }
        }
        setLoading(false);
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const [b, p, t, m, c] = await Promise.all([
                fetch(`${API_URL}?action=get_blogs`).then(res => res.json()),
                fetch(`${API_URL}?action=get_portfolios`).then(res => res.json()),
                fetch(`${API_URL}?action=get_templates`).then(res => res.json()),
                fetch(`${API_URL}?action=get_messages`).then(res => res.json()),
                fetch(`${API_URL}?action=get_collaborations`).then(res => res.json())
            ]);
            setBlogs(b || []); setPortfolios(p || []); setTemplates(t || []); setMessages(m || []); setCollaborations(c || []);
        } catch (e) {
            console.warn("API Error");
        }
        setLoading(false);
    };

    useEffect(() => {
        if (isLoggedIn) fetchData();
    }, [isLoggedIn, activeTab]);

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#050505] p-4 font-persian relative overflow-hidden" dir="rtl">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/20 to-blue-900/20 pointer-events-none"></div>
                <div className="w-full max-w-md bg-[#18181b]/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative z-10">
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-purple-500/30">
                            <Icon name="lock" size={32} />
                        </div>
                        <h1 className="text-2xl font-black text-white mb-2">پنل مدیریت وب‌مانیا</h1>
                        <p className="text-zinc-400 text-sm">وارد حساب مدیریتی خود شوید</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 mr-2">نام کاربری</label>
                            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full p-4 rounded-xl bg-black/40 border border-white/5 focus:border-purple-500 transition-colors text-white text-right outline-none text-sm" dir="ltr" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 mr-2">رمز عبور</label>
                            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-4 rounded-xl bg-black/40 border border-white/5 focus:border-purple-500 transition-colors text-white text-right outline-none text-sm" dir="ltr" />
                        </div>
                        <button disabled={loading} className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-purple-50 transition-all hover:scale-[1.02] active:scale-[0.98] flex justify-center mt-6">
                            {loading ? <Icon name="loader-2" className="animate-spin" /> : "ورود به سیستم"}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex bg-[#050505] text-white font-persian selection:bg-purple-500 selection:text-white" dir="rtl">
            {/* Sidebar */}
            <div className="w-72 bg-[#09090b] border-l border-white/5 flex flex-col p-6 fixed h-full right-0 top-0 overflow-y-auto z-20 shadow-2xl">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">W</div>
                    <div>
                        <div className="font-bold text-lg tracking-tight">وب‌مانیا</div>
                        <div className="text-[10px] text-zinc-500 font-mono">ADMIN PANEL v2.0</div>
                    </div>
                </div>
                
                <div className="mb-6 px-4">
                    <div className="text-xs font-bold text-zinc-600 mb-4">منوی اصلی</div>
                    <nav className="space-y-1">
                        {[
                            {id: 'dashboard', label: 'داشبورد', icon: 'layout-dashboard'},
                            {id: 'collaborations', label: 'درخواست‌های همکاری', icon: 'users', badge: collaborations.length},
                            {id: 'messages', label: 'پیام‌های پشتیبانی', icon: 'message-square', badge: messages.length},
                        ].map(item => (
                            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full p-3 rounded-xl flex items-center justify-between transition-all group ${activeTab === item.id ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}>
                                <div className="flex items-center gap-3">
                                    <Icon name={item.icon} size={18} />
                                    <span className="text-sm font-bold">{item.label}</span>
                                </div>
                                {item.badge > 0 && <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{item.badge}</span>}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="mb-6 px-4">
                    <div className="text-xs font-bold text-zinc-600 mb-4">مدیریت محتوا</div>
                    <nav className="space-y-1">
                        {[
                            {id: 'blogs', label: 'مدیریت وبلاگ', icon: 'file-text'},
                            {id: 'portfolios', label: 'نمونه‌کارها', icon: 'briefcase'},
                            {id: 'templates', label: 'محصولات و قالب‌ها', icon: 'layout'},
                        ].map(item => (
                            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full p-3 rounded-xl flex items-center gap-3 transition-all group ${activeTab === item.id ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}>
                                <Icon name={item.icon} size={18} />
                                <span className="text-sm font-bold">{item.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                <button onClick={() => { setIsLoggedIn(false); sessionStorage.removeItem('admin_auth'); }} className="mt-auto flex items-center gap-2 text-red-400 hover:text-red-300 p-4 rounded-xl hover:bg-red-500/10 transition-colors mx-2">
                    <Icon name="log-out" size={18} /> <span className="font-bold text-sm">خروج از حساب</span>
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 mr-72 p-8 lg:p-12 overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    <header className="flex justify-between items-center mb-10">
                        <div>
                            <h2 className="text-3xl font-black text-white mb-1">
                                {activeTab === 'dashboard' ? 'داشبورد مدیریتی' : 
                                 activeTab === 'blogs' ? 'مدیریت مقالات' : 
                                 activeTab === 'portfolios' ? 'مدیریت پروژه‌ها' : 
                                 activeTab === 'templates' ? 'فروشگاه قالب' : 
                                 activeTab === 'collaborations' ? 'درخواست‌های همکاری' : 'پشتیبانی آنلاین'}
                            </h2>
                            <p className="text-zinc-500 text-sm">خوش آمدید، ادمین</p>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={fetchData} className="p-3 rounded-full bg-[#18181b] border border-white/10 hover:bg-white/10 hover:rotate-180 transition-all duration-500 text-zinc-400 hover:text-white"><Icon name="refresh-cw" size={20} /></button>
                            <div className="h-12 w-12 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold border-2 border-[#050505] shadow-lg">A</div>
                        </div>
                    </header>

                    {activeTab === 'dashboard' && <Dashboard blogs={blogs} portfolios={portfolios} templates={templates} messages={messages} collaborations={collaborations} />}
                    
                    {activeTab === 'blogs' && <CrudTable type="blog" data={blogs} refresh={fetchData} 
                        fields={[
                            {name: 'title', label: 'عنوان مقاله', placeholder: 'مثلا: آینده هوش مصنوعی...'},
                            {name: 'excerpt', label: 'خلاصه کوتاه', type: 'textarea', placeholder: 'یک توضیح جذاب برای نمایش در کارت...'},
                            {name: 'content', label: 'محتوای کامل', type: 'textarea', placeholder: 'متن اصلی مقاله...'},
                            {name: 'tags', label: 'تگ‌ها', placeholder: 'Tech, AI, Web'},
                            {name: 'readTime', label: 'زمان مطالعه', placeholder: '۵ دقیقه'},
                            {name: 'image_file', label: 'تصویر شاخص', type: 'file'}
                        ]} 
                    />}
                    
                    {activeTab === 'portfolios' && <CrudTable type="portfolio" data={portfolios} refresh={fetchData} 
                        fields={[
                            {name: 'title', label: 'عنوان پروژه', placeholder: 'نام برند یا پروژه'},
                            {name: 'category', label: 'دسته‌بندی', type: 'select', options: [
                                {val: 'shop', txt: 'فروشگاهی'},
                                {val: 'landing', txt: 'لندینگ پیج'},
                                {val: 'web3', txt: 'وب ۳ و بلاکچین'},
                                {val: 'saas', txt: 'SaaS و نرم‌افزار'},
                                {val: 'dashboard', txt: 'دشبورد مدیریتی'},
                                {val: 'pwa', txt: 'PWA'}
                            ]},
                            {name: 'link', label: 'لینک مشاهده', placeholder: 'https://...'},
                            {name: 'image_file', label: 'تصویر پروژه', type: 'file'}
                        ]} 
                    />}
                    
                    {activeTab === 'templates' && <CrudTable type="template" data={templates} refresh={fetchData} 
                        fields={[
                            {name: 'title', label: 'نام قالب', placeholder: 'قالب فروشگاهی دیجی...'},
                            {name: 'category', label: 'دسته‌بندی', type: 'select', options: [
                                {val: 'shop', txt: 'فروشگاهی'},
                                {val: 'startup', txt: 'شرکتی / استارتاپ'},
                                {val: 'personal', txt: 'شخصی / رزومه'}
                            ]},
                            {name: 'price', label: 'قیمت (تومان)', placeholder: '3,500,000'},
                            {name: 'desc', label: 'توضیحات', type: 'textarea', placeholder: 'توضیحات کامل درباره امکانات قالب...'},
                            {name: 'link', label: 'لینک پیش‌نمایش', placeholder: 'https://...'},
                            {name: 'features', label: 'ویژگی‌ها', placeholder: 'ریسپانسیو, پنل مدیریت, درگاه پرداخت'},
                            {name: 'image_file', label: 'تصویر کاور', type: 'file'},
                            {name: 'source_file', label: 'فایل سورس (Zip)', type: 'file'}
                        ]} 
                    />}
                    
                    {activeTab === 'messages' && <MessagesList messages={messages} />}
                    {activeTab === 'collaborations' && <CollaborationsList items={collaborations} />}
                </div>
            </div>
        </div>
    );
};

const Dashboard = ({ blogs, portfolios, templates, messages, collaborations }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="کل مقالات" value={blogs.length} icon="file-text" color="from-blue-500 to-cyan-400" />
        <StatCard title="پروژه‌های فعال" value={portfolios.length} icon="briefcase" color="from-purple-500 to-pink-500" />
        <StatCard title="قالب‌های فروشگاه" value={templates.length} icon="layout" color="from-orange-500 to-amber-400" />
        <StatCard title="درخواست همکاری" value={collaborations.length} icon="users" color="from-emerald-500 to-green-400" />
        
        <div className="col-span-full mt-8">
            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2"><Icon name="activity" className="text-purple-500" /> فعالیت‌های اخیر</h3>
            <div className="bg-[#18181b] rounded-3xl border border-white/5 p-8 flex flex-col items-center justify-center text-zinc-500 h-64">
                <Icon name="bar-chart-2" size={48} className="mb-4 opacity-20" />
                <p>نمودار بازدید سایت به زودی اضافه می‌شود...</p>
            </div>
        </div>
    </div>
);

const StatCard = ({ title, value, icon, color }) => (
    <div className="p-1 rounded-[2rem] bg-gradient-to-br opacity-100 relative group hover:-translate-y-1 transition-transform duration-300">
        <div className={`absolute inset-0 bg-gradient-to-br ${color} rounded-[2rem] blur-lg opacity-40 group-hover:opacity-60 transition-opacity`}></div>
        <div className="bg-[#18181b] p-6 rounded-[1.8rem] relative h-full flex items-center gap-5 border border-white/5">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg`}>
                <Icon name={icon} size={28} />
            </div>
            <div>
                <div className="text-zinc-400 text-sm font-medium mb-1">{title}</div>
                <div className="text-3xl font-black text-white">{value}</div>
            </div>
        </div>
    </div>
);

const CrudTable = ({ type, data, refresh, fields }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({});
    const [uploading, setUploading] = useState(false);

    const handleInputChange = (e, field) => {
        if (field.type === 'file') {
            setFormData({ ...formData, [field.name]: e.target.files[0] });
        } else {
            setFormData({ ...formData, [field.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);
        const data = new FormData();
        
        Object.keys(formData).forEach(key => {
            if (key !== 'image_file' && key !== 'source_file') {
                data.append(key, formData[key]);
            }
        });
        
        if (formData.image_file instanceof File) data.append('image_file', formData.image_file);
        if (formData.source_file instanceof File) data.append('source_file', formData.source_file);
        
        if (editingItem) {
            data.append('id', editingItem.id);
            data.append('existing_image', editingItem.image);
            if (editingItem.file_path) data.append('existing_file', editingItem.file_path);
        }

        try {
            const res = await fetch(`${API_URL}?action=save_${type}`, { method: 'POST', body: data });
            const result = await res.json();
            if(result.success) {
                setIsModalOpen(false);
                refresh();
            } else {
                alert("خطا: " + result.error);
            }
        } catch (err) { alert("خطا در اتصال به سرور"); }
        setUploading(false);
    };

    const handleDelete = async (id) => {
        if (!confirm('آیا از حذف اطمینان دارید؟')) return;
        try {
            await fetch(`${API_URL}?action=delete_${type}`, { 
                method: 'POST', 
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ id }) 
            });
            refresh();
        } catch (err) { alert("خطا در حذف"); }
    };

    const openEdit = (item) => { setEditingItem(item); setFormData({...item}); setIsModalOpen(true); };
    const openNew = () => { setEditingItem(null); setFormData({}); setIsModalOpen(true); };

    return (
        <div>
            <button onClick={openNew} className="mb-8 px-8 py-4 bg-white text-black rounded-2xl font-bold flex items-center gap-2 hover:bg-purple-50 transition-colors shadow-lg hover:shadow-white/20">
                <Icon name="plus-circle" size={20} /> افزودن آیتم جدید
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {data.map(item => (
                    <div key={item.id} className="bg-[#18181b] border border-white/5 rounded-3xl p-5 flex flex-col gap-4 hover:border-purple-500/30 transition-colors group">
                        <div className="relative h-48 rounded-2xl overflow-hidden bg-black/50">
                            {item.image ? (
                                <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-zinc-600"><Icon name="image-off" size={32} /></div>
                            )}
                            <div className="absolute top-3 right-3 flex gap-2">
                                <button onClick={() => openEdit(item)} className="p-2 bg-white/90 text-black rounded-lg hover:scale-110 transition-transform"><Icon name="edit-2" size={16} /></button>
                                <button onClick={() => handleDelete(item.id)} className="p-2 bg-red-500/90 text-white rounded-lg hover:scale-110 transition-transform"><Icon name="trash-2" size={16} /></button>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-white mb-1 truncate">{item.title}</h3>
                            <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                                {item.category && <span className="px-2 py-1 bg-white/5 rounded-md text-zinc-300">{item.category}</span>}
                                {item.price && <span className="text-green-400">{item.price} تومان</span>}
                                {item.read_time && <span>{item.read_time}</span>}
                            </div>
                            <p className="text-sm text-zinc-400 line-clamp-2 h-10">{item.excerpt || item.description || item.desc || "بدون توضیحات"}</p>
                        </div>
                        {item.file_path && (
                            <a href={item.file_path} target="_blank" className="mt-auto py-3 bg-white/5 rounded-xl text-center text-sm font-bold text-purple-400 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                                <Icon name="download" size={16} /> دانلود فایل ضمیمه
                            </a>
                        )}
                    </div>
                ))}
            </div>
            {data.length === 0 && <div className="text-center p-20 text-zinc-500 bg-[#18181b] rounded-3xl border border-white/5">هنوز هیچ آیتمی ثبت نشده است.</div>}

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-[#18181b] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2rem] p-8 border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-black text-white flex items-center gap-3">
                                {editingItem ? <><Icon name="edit" className="text-purple-500" /> ویرایش آیتم</> : <><Icon name="plus-square" className="text-purple-500" /> افزودن جدید</>}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><Icon name="x" /></button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {fields.map(field => (
                                <div key={field.name} className={field.type === 'textarea' ? "md:col-span-2" : ""}>
                                    <label className="block text-xs font-bold text-zinc-400 mb-2 mr-1">{field.label}</label>
                                    
                                    {field.type === 'textarea' ? (
                                        <textarea 
                                            value={formData[field.name] || ''} 
                                            onChange={e => handleInputChange(e, field)} 
                                            placeholder={field.placeholder}
                                            className="w-full p-4 rounded-2xl bg-black/30 border border-white/5 focus:border-purple-500 transition-all min-h-[120px] text-right text-white outline-none resize-y" 
                                        />
                                    ) : field.type === 'file' ? (
                                        <div className="relative">
                                            <input type="file" id={field.name} onChange={e => handleInputChange(e, field)} className="hidden" />
                                            <label htmlFor={field.name} className="flex flex-col items-center justify-center w-full p-8 rounded-2xl border-2 border-dashed border-white/10 bg-black/20 hover:bg-black/40 hover:border-purple-500/50 transition-all cursor-pointer group">
                                                <Icon name="upload-cloud" size={32} className="text-zinc-500 group-hover:text-purple-400 mb-2 transition-colors" />
                                                <span className="text-xs font-bold text-zinc-400 group-hover:text-white">{formData[field.name] ? formData[field.name].name : 'انتخاب فایل'}</span>
                                            </label>
                                            {editingItem && editingItem[field.name === 'image_file' ? 'image' : 'file_path'] && <div className="absolute top-2 left-2 bg-green-500/20 text-green-400 text-[10px] px-2 py-1 rounded-full">فایل دارد</div>}
                                        </div>
                                    ) : field.type === 'select' ? (
                                        <select value={formData[field.name] || ''} onChange={e => handleInputChange(e, field)} className="w-full p-4 rounded-2xl bg-black/30 border border-white/5 focus:border-purple-500 transition-all text-right text-white outline-none appearance-none">
                                            <option value="">انتخاب کنید...</option>
                                            {field.options.map(opt => <option key={opt.val} value={opt.val}>{opt.txt}</option>)}
                                        </select>
                                    ) : (
                                        <input 
                                            type="text" 
                                            value={formData[field.name] || ''} 
                                            onChange={e => handleInputChange(e, field)} 
                                            placeholder={field.placeholder}
                                            className="w-full p-4 rounded-2xl bg-black/30 border border-white/5 focus:border-purple-500 transition-all text-right text-white outline-none" 
                                        />
                                    )}
                                </div>
                            ))}
                            <div className="md:col-span-2 flex gap-4 pt-6 border-t border-white/5 mt-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 p-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-bold text-zinc-400">انصراف</button>
                                <button type="submit" disabled={uploading} className="flex-1 p-4 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-500 transition-colors shadow-lg shadow-purple-500/20 flex justify-center gap-2">
                                    {uploading ? <Icon name="loader-2" className="animate-spin" /> : "ذخیره تغییرات"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const MessagesList = ({ messages }) => (
    <div className="grid gap-4">
        {messages.map(msg => (
            <div key={msg.id} className="bg-[#18181b] p-6 rounded-[1.5rem] border border-white/5 hover:border-purple-500/20 transition-colors flex gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center text-white font-bold shrink-0">
                    <Icon name="user" size={20} />
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h4 className="font-bold text-white text-lg">{msg.name}</h4>
                            <span className="text-purple-400 text-sm font-mono" dir="ltr">{msg.phone}</span>
                        </div>
                        <span className="text-xs text-zinc-500 bg-black/30 px-2 py-1 rounded-lg" dir="ltr">{msg.created_at}</span>
                    </div>
                    <div className="bg-black/20 p-4 rounded-2xl rounded-tr-none text-zinc-300 text-sm leading-relaxed border border-white/5">
                        {msg.message}
                    </div>
                    <div className="mt-3 flex justify-end">
                         <button className="text-xs flex items-center gap-1 text-zinc-500 hover:text-white transition-colors"><Icon name="reply" size={14} /> پاسخ دادن</button>
                    </div>
                </div>
            </div>
        ))}
        {messages.length === 0 && <div className="text-center text-zinc-500 p-20 bg-[#18181b] rounded-3xl border border-white/5">صندوق پیام‌ها خالی است.</div>}
    </div>
);

const CollaborationsList = ({ items }) => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {items.map(item => (
            <div key={item.id} className="bg-[#18181b] p-8 rounded-[2rem] border border-white/5 relative overflow-hidden hover:border-green-500/30 transition-colors group">
                <div className="absolute top-0 left-0 p-3 bg-gradient-to-br from-emerald-500 to-green-600 text-white text-xs font-bold rounded-br-2xl shadow-lg">{item.business_type}</div>
                
                <div className="flex items-start justify-between mb-6 mt-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-green-400 border border-white/5">
                            <Icon name="briefcase" size={24} />
                        </div>
                        <div>
                            <h3 className="font-black text-xl text-white">{item.name}</h3>
                            <div className="text-zinc-400 text-sm mt-1 font-mono" dir="ltr">{item.phone}</div>
                        </div>
                    </div>
                </div>
                
                <div className="space-y-4">
                    <div className="bg-black/30 p-5 rounded-2xl border border-white/5">
                        <div className="text-xs font-bold text-zinc-500 mb-2 flex items-center gap-1"><Icon name="info" size={12} /> درباره کسب‌وکار</div>
                        <p className="text-sm text-zinc-300 leading-relaxed">{item.description}</p>
                    </div>
                    <div className="bg-black/30 p-5 rounded-2xl border border-white/5">
                        <div className="text-xs font-bold text-zinc-500 mb-2 flex items-center gap-1"><Icon name="lightbulb" size={12} /> ایده و هدف</div>
                        <p className="text-sm text-zinc-300 leading-relaxed">{item.idea}</p>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-zinc-500">بودجه پیشنهادی</span>
                        <span className="font-bold text-green-400 text-lg">{item.budget}</span>
                    </div>
                    <div className="text-xs text-zinc-600 font-mono" dir="ltr">{item.created_at}</div>
                </div>
            </div>
        ))}
        {items.length === 0 && <div className="col-span-full text-center text-zinc-500 p-20 bg-[#18181b] rounded-3xl border border-white/5">هنوز فرم همکاری ثبت نشده است.</div>}
    </div>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminApp />);


