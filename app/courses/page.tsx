import Link from "next/link";

export default function Home() {
return (
<main dir="rtl" className="min-h-screen bg-slate-50 text-slate-800">

  {/* Header */}
  <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

      <div>
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-blue-700">
          IS Hub
        </Link>
        <p className="text-xs text-slate-500">
          منصة طلاب نظم المعلومات
        </p>
      </div>

      <nav className="hidden items-center gap-8 md:flex">
        <Link href="/" className="font-medium text-blue-700">
          الرئيسية
        </Link>

        <Link href="/courses" className="text-slate-600 transition hover:text-blue-700">
          المقررات
        </Link>

        <a href="#library" className="text-slate-600 transition hover:text-blue-700">
          المكتبة
        </a>

        <a href="#community" className="text-slate-600 transition hover:text-blue-700">
          المجتمع
        </a>
      </nav>

      <div className="flex items-center gap-2">
        <button className="rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-slate-100 sm:px-4">
          تسجيل الدخول
        </button>

        <button className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800">
          إنشاء حساب
        </button>
      </div>

    </div>
  </header>

  {/* Hero */}
  <section className="mx-auto max-w-7xl px-5 py-12 md:py-20">

    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-bl from-blue-950 via-blue-800 to-blue-600 px-7 py-14 text-white shadow-xl md:px-16 md:py-20">

      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative max-w-3xl">

        <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
          🎓 مجتمع طلاب نظم المعلومات
        </span>

        <h2 className="mt-8 text-4xl font-extrabold leading-tight md:text-6xl md:leading-tight">
          رحلتك الجامعية،
          <br />
          <span className="text-cyan-300">أصبحت أكثر تنظيمًا</span>
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
          اكتشف بيئة تعليمية تجمع مقرراتك ومحاضراتك وملخصاتك،
          وتقرّبك من زملائك في مكان واحد مصمم لخدمة رحلتك الجامعية.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/courses"
            className="rounded-xl bg-white px-7 py-3.5 font-bold text-blue-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            استكشف المقررات ←
          </Link>

          <a
            href="#library"
            className="rounded-xl border border-white/30 bg-white/5 px-7 py-3.5 font-semibold transition hover:bg-white/10"
          >
            تعرف على خدماتنا
          </a>
        </div>

      </div>

    </div>
  </section>

  {/* Features */}
  <section id="library" className="mx-auto max-w-7xl px-5 pb-20">

    <div className="mb-12 text-center">
      <span className="text-sm font-bold text-blue-700">
        كل شيء في مكان واحد
      </span>

      <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
        أدوات تساعدك على النجاح
      </h2>

      <p className="mx-auto mt-4 max-w-xl leading-8 text-slate-500">
        نظم حياتك الدراسية، ووفّر وقتك، واستفد من مجتمعك الجامعي.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

      <Feature
        icon="📚"
        title="المكتبة التعليمية"
        description="محاضرات وملخصات ونماذج اختبارات منظمة لتصل إلى ما تحتاجه بسهولة."
      />

      <Feature
        icon="🎓"
        title="المقررات الدراسية"
        description="مساحة منظمة لكل مقرر، تجمع مواده الدراسية ومحتوياته."
      />

      <Feature
        icon="💬"
        title="المجتمع الطلابي"
        description="تواصل مع زملائك وتبادل المعرفة والخبرات في مجموعات طلابية."
      />

      <Feature
        icon="📢"
        title="الإعلانات والتنبيهات"
        description="ابقَ على اطلاع بالإعلانات المهمة والمستجدات الجامعية."
      />

    </div>
  </section>

  {/* CTA */}
  <section id="community" className="mx-auto max-w-7xl px-5 pb-20">
    <div className="rounded-3xl border border-blue-100 bg-blue-50 px-7 py-12 text-center md:px-12">

      <h2 className="text-2xl font-extrabold md:text-3xl">
        مستعد لتجربة جامعية أكثر تنظيمًا؟
      </h2>

      <p className="mt-4 leading-8 text-slate-600">
        انضم إلى IS Hub واجعل مواردك الدراسية أقرب إليك.
      </p>

      <button className="mt-7 rounded-xl bg-blue-700 px-8 py-3.5 font-bold text-white transition hover:bg-blue-800">
        انضم إلى المنصة
      </button>

    </div>
  </section>

  {/* Footer */}
  <footer className="border-t border-slate-200 bg-white">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-7 text-sm text-slate-500 md:flex-row">
      <p>© 2026 IS Hub — منصة طلاب نظم المعلومات</p>
      <p>صُممت لتجمع المعرفة وتصنع مجتمعًا أفضل.</p>
    </div>
  </footer>

</main>

);
}

function Feature({
icon,
title,
description,
}: {
icon: string;
title: string;
description: string;
}) {
return (
<article className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-xl">

  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition group-hover:bg-blue-100">
    {icon}
  </div>

  <h3 className="mb-3 text-lg font-bold">
    {title}
  </h3>

  <p className="leading-8 text-slate-500">
    {description}
  </p>

</article>

);
}