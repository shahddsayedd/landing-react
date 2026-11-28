import { useState } from "react";

/* ===== بيانات الصفحة: عدّل هنا بس ===== */
const BRAND = "محمصة الندى";
const WHATSAPP = "201000000000"; // رقمك بصيغة دولية بدون +
const FORM_ENDPOINT = ""; // حط رابط Formspree هنا عشان الفورم يبعت إيميل فعلي

const WEEKLY = [
  { name: "إثيوبيا يرغاتشيف", note: "حمضية خفيفة ونفحة توت", price: 380 },
  { name: "كولومبيا سوبريمو", note: "متوازنة وطعم كراميل", price: 320 },
  { name: "برازيل سانتوس", note: "ثقيلة وطعم شوكولاتة", price: 290 },
];

const SERVICES = [
  { title: "توصيل أسبوعي", text: "بنحمص يوم الأربع ونوصلك يوم الخميس طازة." },
  { title: "اشتراك شهري", text: "اختار صنفك مرة واحدة وإحنا نكمل كل شهر." },
  { title: "طحن حسب طريقتك", text: "تركي، فلتر، إسبريسو، أو بن حبوب كما هو." },
];

const BEANS = [
  { name: "تحميص فاتح", level: "#B98A4E", text: "للفلتر والمذاق الفواكهي" },
  { name: "تحميص وسط", level: "#7A4E2D", text: "للاستخدام اليومي في البيت" },
  { name: "تحميص غامق", level: "#3B2417", text: "للإسبريسو واللاتيه" },
  { name: "خلطة الندى", level: "#5A3722", text: "خلطتنا الخاصة، ثقيلة ومتوازنة" },
];

/* ===== الصفحة ===== */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Beans />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {BRAND}. كل الحقوق محفوظة.</p>
        <p className="links">
          <a href={`https://wa.me/${WHATSAPP}`}>واتساب</a>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">انستجرام</a>
          <a href="https://facebook.com/" target="_blank" rel="noreferrer">فيسبوك</a>
        </p>
      </footer>
    </>
  );
}

function Header() {
  return (
    <header className="header">
      <a className="logo" href="#top">{BRAND}</a>
      <nav aria-label="القائمة الرئيسية">
        <a href="#services">الخدمات</a>
        <a href="#beans">الأصناف</a>
        <a href="#contact">تواصل</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <h1>قهوة محمصة هذا الأسبوع، وعند بابك الخميس.</h1>
        <p>
          بنختار حبوب مختصة من مزارع معروفة، ونحمصها على دفعات صغيرة، ونطحنها
          زي ما تحب.
        </p>
        <a className="btn" href="#contact">اطلب أول كيس</a>
      </div>

      <aside className="board" aria-label="تحميص هذا الأسبوع">
        <h2>تحميص هذا الأسبوع</h2>
        <ul>
          {WEEKLY.map((c) => (
            <li key={c.name}>
              <div>
                <strong>{c.name}</strong>
                <span>{c.note}</span>
              </div>
              <b>{c.price} ج / ٢٥٠ جم</b>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section">
      <h2>خدماتنا</h2>
      <div className="services">
        {SERVICES.map((s) => (
          <article key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Beans() {
  return (
    <section id="beans" className="section alt">
      <h2>درجات التحميص</h2>
      <div className="beans">
        {BEANS.map((b) => (
          <article key={b.name} className="bean">
            <span className="swatch" style={{ background: b.level }} aria-hidden="true" />
            <h3>{b.name}</h3>
            <p>{b.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | failed

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (form.name.trim().length < 3) err.name = "اكتب اسمك (٣ حروف على الأقل).";
    if (!/^01[0-9]{9}$/.test(form.phone.trim()))
      err.phone = "اكتب رقم موبايل مصري صحيح، مثال: 01012345678";
    if (form.message.trim().length < 10) err.message = "اكتب تفاصيل طلبك (١٠ حروف على الأقل).";
    return err;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;

    setStatus("sending");
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("request failed");
      }
      setStatus("done");
      setForm({ name: "", phone: "", message: "" });
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="section">
      <h2>اطلب أو اسأل</h2>
      <form className="form" onSubmit={onSubmit} noValidate>
        <label>
          الاسم
          <input name="name" value={form.name} onChange={onChange} autoComplete="name" />
          {errors.name && <small role="alert">{errors.name}</small>}
        </label>
        <label>
          رقم الموبايل
          <input name="phone" value={form.phone} onChange={onChange} inputMode="tel" dir="ltr" />
          {errors.phone && <small role="alert">{errors.phone}</small>}
        </label>
        <label>
          طلبك
          <textarea name="message" rows="4" value={form.message} onChange={onChange} />
          {errors.message && <small role="alert">{errors.message}</small>}
        </label>

        <button className="btn" disabled={status === "sending"}>
          {status === "sending" ? "جاري الإرسال..." : "أرسل الطلب"}
        </button>

        {status === "done" && <p className="ok" role="status">وصلنا طلبك، هنتواصل معاك قريب.</p>}
        {status === "failed" && (
          <p className="bad" role="alert">
            الإرسال فشل. جرّب تاني أو كلمنا على واتساب.
          </p>
        )}
      </form>
    </section>
  );
}
