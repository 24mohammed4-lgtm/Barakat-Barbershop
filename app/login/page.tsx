"use client";

import { useState } from "react";

const services = [
  { name: "حلاقة شعر", price: "10,000 د.ع" },
  { name: "حلاقة ذقن", price: "يحدد في الصالون" },
  { name: "شعر وذقن", price: "يحدد في الصالون" },
];

export default function Home() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("حلاقة شعر");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("تم تجهيز طلبك كمعاينة. ربط الإرسال الفعلي ولوحة الحلاق يتطلب إعداد قاعدة البيانات وتسجيل الدخول.");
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
          <p>أرسل طلب الحجز، وسيقوم الحلاق بتأكيد الموعد.</p>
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
          <button type="submit">إرسال طلب الحجز</button>
          {message && <p className="notice" role="status">{message}</p>}
          <small>هذا نموذج واجهة أولية؛ لن يُرسل الطلب إلى الصالون قبل ربط النظام بالخادم.</small>
        </form>

        <footer>© لمسة فن — LAMSET FAN</footer>
      </section>
    </main>
  );
}
