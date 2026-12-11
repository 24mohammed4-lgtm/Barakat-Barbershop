"use client";

import { useState } from "react";

const services = [
  { name: "حلاقة شعر", price: "10,000 د.ع" },
  { name: "حلاقة ذقن", price: "يحدد في الصالون" },
  { name: "شعر وذقن", price: "يحدد في الصالون" },
];

const SALON_WHATSAPP = "9647718220215";

export default function Home() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("حلاقة شعر");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const [checkPhone, setCheckPhone] = useState("");
  const [cutsCount, setCutsCount] = useState<number | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const text = `مرحباً صالون لَمْسَة فَنّ ✂️
أرغب بحجز موعد جديد:
👤 *الاسم:* ${name}
📱 *الهاتف:* ${phone}
💈 *الخدمة:* ${service}
📅 *التاريخ:* ${date}
⏰ *الوقت:* ${time}`;

    const whatsappUrl = `https://wa.me{SALON_WHATSAPP}?text=${encodeURIComponent(text)}`;

    const saved = Number(localStorage.getItem(`cuts_${phone}`) || "0");
    localStorage.setItem(`cuts_${phone}`, String(saved));

    setMessage("جاري تحويلك إلى واتساب الصالون لتأكيد الحجز...");
    window.open(whatsappUrl, "_blank");
  }

  function checkLoyalty(e: React.FormEvent) {
    e.preventDefault();
    if (!checkPhone) return;
    const count = Number(localStorage.getItem(`cuts_${checkPhone}`) || "0");
    setCutsCount(count);
  }

  return (
    <main>
      <header className="hero">
        <div className="brand-mark">✂</div>
        <p className="eyebrow">BARBER • STYLE • ELEGANCE</p>
        <h1>لَمْسَة فَنّ</h1>
        <p className="latin">LAMSET FAN</p>
        <p className="tagline">أناقتك تبدأ من هنا</p>
        <span className="location">بغداد — الحسينية</span>
      </header>

      <section className="content">
        <div className="intro">
          <span className="gold-line" />
          <h2>احجز موعدك</h2>
          <p>أرسل طلب الحجز مباشرة عبر الواتساب، وسيقوم الحلاق بتأكيد الموعد.</p>
        </div>

        <div className="cards">
          <article className="info-card">
            <span>◷</span><strong>أوقات الدوام</strong>
            <p>يومياً من 10 صباحاً إلى 10 مساءً</p>
          </article>
          <article className="info-card">
            <span>د.ع</span><strong>سعر حلاقة الشعر</strong>
            <p>10,000 دينار عراقي</p>
          </article>
          <article className="info-card">
            <span>★</span><strong>برنامج الولاء</strong>
            <p>بعد خمس حلاقات مدفوعة ومكتملة، السادسة مجاناً.</p>
          </article>
        </div>

        <form className="booking" onSubmit={submit}>
          <h2>طلب حجز جديد</h2>
          <label>الاسم
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="اسمك الكامل" />
          </label>
          <label>رقم الهاتف
            <input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="07xxxxxxxxx" />
          </label>
          <label>الخدمة
            <select value={service} onChange={e => setService(e.target.value)}>
              {services.map(s => <option key={s.name}>{s.name}</option>)}
            </select>
          </label>
          <div className="two">
            <label>التاريخ<input required type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
            <label>الوقت<input required type="time" min="10:00" max="22:00" value={time} onChange={e => setTime(e.target.value)} /></label>
          </div>
          <button type="submit">إرسال الحجز عبر واتساب 📲</button>
          {message && <p className="notice" role="status">{message}</p>}
        </form>

        <form className="booking" onSubmit={checkLoyalty} style={{ marginTop: "2rem" }}>
          <h2>بطاقة الولاء (حلاقاتي)</h2>
          <p style={{ fontSize: "0.9rem", opacity: 0.85, marginBottom: "1rem" }}>
            أدخل رقم هاتفك لمعرفة عدد حلاقاتك المتبقية للحصول على الحلاقة السادسة مجاناً.
          </p>
          <label>رقم الهاتف المسجل
            <input
              required
              type="tel"
              value={checkPhone}
              onChange={e => setCheckPhone(e.target.value)}
              placeholder="07xxxxxxxxx"
            />
          </label>
          <button type="submit">عرض رصيد الحلاقات ★</button>

          {cutsCount !== null && (
            <div className="notice" style={{ marginTop: "1rem", textAlign: "center" }}>
              <p><strong>عدد الحلاقات المكتملة:</strong> {cutsCount % 5} من 5</p>
              <p>
                {cutsCount > 0 && cutsCount % 5 === 0
                  ? "🎉 مبروك! حلاقتك القادمة مجانية بالكامل!"
                  : `متبقي لك ${5 - (cutsCount % 5)} حلاقات للحصول على حلاقة مجانية.`}
              </p>
            </div>
          )}
        </form>

        <footer>© لمسة فن — LAMSET FAN</footer>
      </section>
    </main>
  );
}
