/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  MessageCircle, 
  Zap,
  MapPin,
  Phone
} from 'lucide-react';

export default function App() {
  const [targetDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 4);
    return date;
  });

  const calculateTimeLeft = () => {
    const difference = +targetDate - +new Date();
    let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  console.log("Al-Alami Phone App is running...");
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-eid-gold/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-eid-gold/10 blur-[150px] rounded-full"></div>

      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-5xl w-full text-center space-y-16 z-10"
      >
        {/* Logo/Brand */}
        <div className="flex flex-col items-center gap-6">
          <motion.div 
            initial={{ scale: 0.5, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="w-24 h-24 gold-gradient rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.4)] relative"
          >
            <Smartphone size={48} className="text-eid-dark" />
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-2 -right-2 bg-eid-gold text-eid-dark p-2 rounded-full shadow-lg"
            >
              <Zap size={16} fill="currentColor" />
            </motion.div>
          </motion.div>
          <div className="space-y-2">
            <p className="text-eid-gold tracking-[0.2em] text-sm md:text-base font-bold">العالمي فون يقدم</p>
            <h1 className="text-6xl md:text-8xl font-black font-display gold-text tracking-tighter leading-none">
              عروض العيد
            </h1>
          </div>
        </div>

        {/* Countdown Timer */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex justify-center gap-3 md:gap-6 text-center mt-8" dir="ltr"
        >
          {[
            { label: 'أيام', value: timeLeft.days },
            { label: 'ساعات', value: timeLeft.hours },
            { label: 'دقائق', value: timeLeft.minutes },
            { label: 'ثواني', value: timeLeft.seconds }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-3 md:p-5 w-20 md:w-28 backdrop-blur-md shadow-[0_0_30px_rgba(212,175,55,0.1)]">
              <div className="text-3xl md:text-5xl font-bold text-eid-gold font-mono">{item.value.toString().padStart(2, '0')}</div>
              <div className="text-xs md:text-sm font-bold opacity-80 mt-2">{item.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Teaser Image Container */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
          className="relative group px-4"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-eid-gold/30 via-transparent to-eid-gold/30 rounded-[3.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-eid-dark border border-white/10 rounded-[3.5rem] overflow-hidden shadow-[0_50px_120px_rgba(0,0,0,0.9)]">
            {/* The image from the user's prompt (placeholder used here) */}
            <img 
              src="/images/products.png" 
              alt="منتجات العالمي فون" 
              className="w-full h-auto object-cover opacity-80 group-hover:scale-105 transition-transform duration-2000 ease-in-out"
              referrerPolicy="no-referrer"
            />
            {/* Discount Badge */}
            <div className="absolute top-6 right-6 bg-eid-gold text-eid-dark px-5 py-2 rounded-full font-black text-sm shadow-[0_0_20px_rgba(212,175,55,0.6)] z-20 animate-pulse">
              خصم 30%
            </div>
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-eid-dark via-transparent to-transparent opacity-80"></div>
          </div>
        </motion.div>

        {/* Price & Teaser Text */}
        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 50 }}
            className="inline-block"
          >
            <div className="bg-white/5 border border-white/10 px-16 py-10 rounded-[3rem] backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1.5 gold-gradient opacity-70"></div>
              <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <p className="text-4xl md:text-6xl font-black leading-tight mb-2">
                الأسعار تبدأ من <span className="text-eid-gold">50 ج</span> فقط
              </p>
              <div className="h-px w-1/2 mx-auto bg-gradient-to-r from-transparent via-eid-gold/40 to-transparent my-8"></div>
              <p className="text-2xl md:text-4xl opacity-70 font-bold">
                وأعلى سعر <span className="text-eid-gold">100 ج</span>
              </p>
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-5xl md:text-7xl font-black font-display tracking-tight leading-tight"
            >
              انتظروا أقوى <span className="gold-text italic">مفاجأة</span> قريباً! 🚀
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-xl md:text-2xl opacity-40 max-w-3xl mx-auto leading-relaxed font-medium"
            >
              نحن نجهز لكم تشكيلة حصرية من السماعات والوصلات الأصلية بأفضل جودة وأقل سعر في السوق المصري. كونوا على الموعد لتجربة صوتية لا مثيل لها.
            </motion.p>
          </div>
        </div>

        {/* Address and Contact Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="grid md:grid-cols-2 gap-6 text-right w-full max-w-4xl mx-auto"
        >
          {/* Address */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-[2rem] backdrop-blur-md hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-3 mb-4 text-eid-gold">
              <MapPin size={28} />
              <h3 className="text-2xl font-bold">العنوان</h3>
            </div>
            <p className="text-lg opacity-90 leading-relaxed font-medium">
              الوادي الجديد، مركز الفرافرة<br/>
              مطلع أبو الهول، مبنى المهندس محمد عمران
            </p>
          </div>

          {/* Contact Numbers */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-[2rem] backdrop-blur-md hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-3 mb-4 text-eid-gold">
              <Phone size={28} />
              <h3 className="text-2xl font-bold">أرقام التواصل</h3>
            </div>
            <div className="space-y-3 text-lg opacity-90 font-medium">
              <div className="flex justify-between items-center flex-row-reverse">
                <span>المهندس ماجد عماد:</span>
                <a href="tel:01152512100" className="font-mono text-eid-gold hover:underline" dir="ltr">01152512100</a>
              </div>
              <div className="flex justify-between items-center flex-row-reverse">
                <span>رقم إضافي:</span>
                <a href="tel:01002079987" className="font-mono text-eid-gold hover:underline" dir="ltr">01002079987</a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-col items-center gap-6 pt-8"
        >
          <a 
            href="https://wa.me/201152628515" 
            target="_blank" 
            rel="noopener noreferrer"
            className="gold-gradient text-eid-dark px-16 py-5 rounded-full font-bold text-2xl flex items-center justify-center gap-3 hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] hover:scale-105 transition-all duration-300 w-full md:w-auto"
          >
            <MessageCircle size={32} />
            تواصل معنا عبر واتساب
          </a>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <footer className="w-full px-4 mt-20 pb-8 relative z-20">
        <div className="flex flex-col items-center justify-center gap-3 opacity-90 hover:opacity-100 transition-opacity duration-300">
          <p className="text-sm tracking-widest uppercase font-bold">© {new Date().getFullYear()} العالمي فون - جميع الحقوق محفوظة</p>
          <div className="flex items-center gap-2 text-sm bg-white/10 px-6 py-3 rounded-full border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <span className="font-bold">تم البرمجة والتطوير بواسطة:</span>
            <a href="https://wa.me/201152628515" target="_blank" rel="noopener noreferrer" className="text-eid-gold hover:underline font-mono flex items-center gap-1 font-bold text-base" dir="ltr">
              <MessageCircle size={18} />
              01152628515
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

