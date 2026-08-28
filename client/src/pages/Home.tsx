/**
 * 디자인 기준: 인더스트리얼 에디토리얼. 서진 인프라 네이비, 실제 제품 중심 이미지,
 * 명확한 실적 데이터와 즉시 연결되는 전화·이메일 CTA를 일관되게 사용한다.
 */
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Download,
  FileText,
  ExternalLink,
  Factory,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { g2bCategories, g2bProducts, type G2BCategory } from "@/data/g2bProducts";

const assets = {
  hero: "/assets/g2b/sj-3-w-25835711.jpg",
  symbol: "/assets/seojintech-logo-final.jpg",
};

const navItems = [
  ["회사소개", "about"],
  ["나라장터(MAS)", "products"],
  ["시공실적", "portfolio"],
  ["카탈로그", "catalog"],
  ["견적문의", "contact"],
] as const;

const projects = [
  ["남악신도시 남창천 자전거도로 도로표지병 구입", "", "SJ-3-W", "446", ""],
  ["이양면 오류리 구 지방도 아스콘포장공사", "화순군청", "SJ-1-130Y", "98", "2026.04"],
  ["국도 18호선 진도 의신 돈지지구 교차로 개선사업", "전라남도도로관리사업소", "SJ-4-W", "358", "2026.04"],
  ["지방도 838호선 함평 나산 갓길 정비사업", "전라남도도로관리사업소", "SJ-4-W", "102", "2026.04"],
  ["국도 18호선 장흥 안양 수문지구 교차로 개선사업", "전라남도도로관리사업소", "SJ-3-W", "330", "2026.03"],
  ["위임국도 2호선 시선유도시설 설치사업(신안 도초·비금)", "전라남도도로관리사업소", "SJ-3-W", "824", "2026.02"],
  ["국도 77호선 완도 고금 가교지구 교차로 개선사업", "전라남도도로관리사업소", "SJ-3-W", "158", "2026.01"],
  ["국도 77호선 완도 군외 원동지구 교차로 개선사업", "전라남도도로관리사업소", "SJ-3-W", "169", "2026.01"],
  ["국도 77호선 완도 정도지구 교차로 개선사업", "전라남도도로관리사업소", "SJ-3-W", "159", "2026.01"],
];

const nightGalleryImages = [
  "/assets/g2b/night-install-01.jpg",
  "/assets/g2b/night-install-03.jpg",
  "/assets/g2b/night-install-04.jpg",
  "/assets/g2b/night-install-05.jpg",
];

const solarGalleryImages = [
  "/assets/g2b/solar-install-01.jpg",
  "/assets/g2b/solar-install-02.jpg",
  "/assets/g2b/solar-install-03.jpg",
  "/assets/g2b/solar-install-04.jpg",
  "/assets/g2b/solar-install-05.jpg",
  "/assets/g2b/solar-install-06.jpg",
  "/assets/g2b/solar-install-07.jpg",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeProductCategory, setActiveProductCategory] = useState<G2BCategory>("전체");
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [nightGalleryOpen, setNightGalleryOpen] = useState(false);
  const [nightGalleryIndex, setNightGalleryIndex] = useState(0);
  const [solarGalleryOpen, setSolarGalleryOpen] = useState(false);
  const [solarGalleryIndex, setSolarGalleryIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!nightGalleryOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNightGalleryOpen(false);
      if (event.key === "ArrowLeft") {
        setNightGalleryIndex((current) => (current - 1 + nightGalleryImages.length) % nightGalleryImages.length);
      }
      if (event.key === "ArrowRight") {
        setNightGalleryIndex((current) => (current + 1) % nightGalleryImages.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [nightGalleryOpen]);

  useEffect(() => {
    if (!solarGalleryOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSolarGalleryOpen(false);
      if (event.key === "ArrowLeft") {
        setSolarGalleryIndex((current) => (current - 1 + solarGalleryImages.length) % solarGalleryImages.length);
      }
      if (event.key === "ArrowRight") {
        setSolarGalleryIndex((current) => (current + 1) % solarGalleryImages.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [solarGalleryOpen]);

  const closeMenu = () => setMenuOpen(false);

  const companyEmail = "sjtk03615@naver.com";
  const openNaverMail = (subject: string) => {
    // 수신 회사주소가 확실히 보이도록 먼저 안내하고 주소를 복사한다.
    if (navigator.clipboard) {
      navigator.clipboard.writeText(companyEmail).catch(() => undefined);
    }
    window.alert(`받는 사람(서진테크)\n${companyEmail}\n\n회사 이메일 주소를 복사했습니다. 네이버 메일의 '받는 사람'에 붙여넣어 주세요.`);
    window.open("https://mail.naver.com/v2/new", "_blank", "noopener,noreferrer");
  };

  // 메인 화면 슬라이드: 용접철망은 제외하고 도로안전 제품만 순차 노출
  const heroProducts = g2bProducts.filter((product) => product.category !== "용접철망");
  const heroProduct = heroProducts[heroSlide % Math.max(heroProducts.length, 1)];

  useEffect(() => {
    if (heroProducts.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroProducts.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [heroProducts.length]);

  const productOrder = ["SJ-3-W", "SJ-3-Y", "SJ-5-W", "SJ-4-W", "SJ-1-130DY", "SJ-1-130DW", "SJ-1-130Y", "SJ-1-130W"];
  const orderedProducts = [...g2bProducts].sort((a, b) => {
    if (a.category === "도로표지병" && b.category !== "도로표지병") return -1;
    if (a.category !== "도로표지병" && b.category === "도로표지병") return 1;
    if (a.category === "도로표지병" && b.category === "도로표지병") {
      const ai = productOrder.indexOf(a.model);
      const bi = productOrder.indexOf(b.model);
      return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
    }
    return 0;
  });
  const filteredProducts = activeProductCategory === "전체"
    ? orderedProducts
    : orderedProducts.filter((product) => product.category === activeProductCategory);
  const visibleProducts = activeProductCategory === "전체" && !showAllProducts
    ? filteredProducts.slice(0, 12)
    : filteredProducts;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          scrolled ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl" : "bg-white/90 backdrop-blur-lg"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="서진테크 홈">
            <img src={assets.symbol} alt="" className="h-12 w-auto max-w-[190px] object-contain" />
            <span className="text-xl font-extrabold tracking-[-0.04em] text-[#153656]">(유)서진테크</span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="주요 메뉴">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded-md px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#153656]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:061-453-3330"
              className="hidden items-center gap-2 rounded-md bg-[#153656] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0e2943] sm:flex"
            >
              <Phone className="h-4 w-4" />
              061-453-3330
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="rounded-md border border-slate-200 p-2.5 text-[#153656] lg:hidden"
              aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 bg-white px-5 py-4 shadow-lg lg:hidden" aria-label="모바일 메뉴">
            <div className="mx-auto grid max-w-7xl gap-1">
              {navItems.map(([label, id]) => (
                <a key={id} href={`#${id}`} onClick={closeMenu} className="rounded-md px-3 py-3 font-semibold text-slate-700 hover:bg-slate-100">
                  {label}
                </a>
              ))}
              <a href="tel:061-453-3330" className="mt-2 flex items-center justify-center gap-2 rounded-md bg-[#153656] px-4 py-3 font-bold text-white">
                <Phone className="h-4 w-4" /> 전화 문의
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-[#eef3f6] pt-20">
          <div className="absolute inset-0 industrial-grid opacity-50" aria-hidden="true" />
          <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[0.86fr_1.14fr] lg:px-8 lg:py-24">
            <div className="z-10 max-w-xl animate-rise">
              <div className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#315e83]">
                <span className="h-px w-10 bg-[#315e83]" />
                ROAD SAFETY SOLUTION
              </div>
              <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-[-0.045em] text-[#102f4b] sm:text-6xl">
                <span className="block">안전한 도로를</span>
                <span className="block">위한 현장의</span>
                <span className="mt-2 block text-[#315e83]">기술력</span>
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-8 text-slate-600">
                (유)서진테크는 도로표지병, 시선유도봉과 용접철망을 제조·공급하며 공공 현장에 필요한 품질과 납기를 책임집니다.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#products" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#153656] px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#0e2943] hover:shadow-xl">
                  나라장터 제품 보기 <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#contact" className="inline-flex items-center justify-center rounded-md border border-[#153656]/25 bg-white/70 px-6 py-3.5 font-bold text-[#153656] transition hover:border-[#153656] hover:bg-white">
                  견적 문의
                </a>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-5 border-t border-[#153656]/15 pt-7">
                {["도로안전", "관급납품", "건자재"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#315e83]" /> {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-rise-delayed">
              <div className="absolute -left-6 -top-6 hidden h-28 w-28 border-l-2 border-t-2 border-[#315e83]/35 lg:block" />
              <div className="relative overflow-hidden rounded-sm bg-slate-900 shadow-[0_30px_80px_rgba(15,42,67,0.2)]">
                <img src={heroProduct?.image ?? assets.hero} alt={heroProduct ? `${heroProduct.model} ${heroProduct.category}` : "서진테크 도로안전 제품"} className="h-[420px] w-full bg-white object-contain p-6 transition-opacity duration-500 sm:h-[520px] sm:p-10" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c2338]/90 via-[#0c2338]/35 to-transparent p-7 pt-24 text-white">
                  <p className="text-xs font-bold tracking-[0.2em] text-sky-200">SEOJIN TECH PRODUCT</p>
                  <p className="mt-2 text-xl font-bold">{heroProduct ? `${heroProduct.model} · ${heroProduct.category}` : "도로안전 제품"}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl divide-y divide-slate-200 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 lg:px-8">
            {[
              ["23", "나라장터 등록 품목", "MAS / G2B"],
              ["2026", "최신 등록·납품 데이터", "공공조달 대응"],
              ["ONE-STOP", "제품·납품·시공 대응", "현장 중심"],
              ["SEOJIN", "도로안전 전문 브랜드", "품질 · 안전 · 신뢰"],
            ].map(([value, label, sub]) => (
              <div key={label} className="px-5 py-7 sm:px-7">
                <p className="font-display text-2xl font-bold tracking-[-0.04em] text-[#153656]">{value}</p>
                <p className="mt-1 text-sm font-bold text-slate-700">{label}</p>
                <p className="mt-1 text-xs text-slate-400">{sub}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-20 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
              <div>
                <p className="section-kicker">ABOUT SEOJIN</p>
                <h2 className="section-heading">도로 위의 안전을<br />제품으로 증명합니다.</h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:justify-self-end">
                현장 조건에 맞는 도로안전 시설물과 규격화된 건자재를 안정적으로 생산·공급합니다. 제품 품질부터 납품 대응까지 실무 중심의 파트너가 되겠습니다.
              </p>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-3">
              {[
                { icon: ShieldCheck, title: "도로안전 전문성", text: "야간과 악천후에서 운전자의 시인성을 높이는 도로안전 제품을 제공합니다." },
                { icon: Factory, title: "제조 품질", text: "규격과 용도에 맞춘 제품을 정밀한 공정과 품질 관리로 생산합니다." },
                { icon: Building2, title: "관급 대응", text: "공공기관 납품과 현장 일정에 필요한 문서·제품·납기 대응을 지원합니다." },
              ].map(({ icon: Icon, title, text }, index) => (
                <article key={title} className="group bg-white p-8 transition hover:bg-[#f5f8fa] lg:p-10">
                  <div className="flex items-start justify-between">
                    <Icon className="h-8 w-8 text-[#315e83]" strokeWidth={1.7} />
                    <span className="font-display text-sm font-bold text-slate-300">0{index + 1}</span>
                  </div>
                  <h3 className="mt-10 text-2xl font-bold tracking-[-0.03em] text-[#153656]">{title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="scroll-mt-20 bg-[#0d2a43] py-24 text-white lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="section-kicker !text-sky-300">G2B REGISTERED PRODUCTS</p>
                <h2 className="font-display mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">나라장터 등록 제품</h2>
                <p className="mt-5 text-lg leading-8 text-slate-300">
                  조달청 나라장터 등록정보 기준으로 제품 이미지·규격·물품식별번호를 제품별로 정리했습니다.
                  도로표지병, 차선분리대, 시선유도봉, 용접철망 전 제품을 한 화면에서 확인할 수 있습니다.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
                  {["도로표지병 8종", "차선분리대 4종", "시선유도봉 4종", "용접철망 7종"].map((label) => (
                    <span key={label} className="border border-sky-300/30 bg-sky-300/10 px-3 py-2 text-sky-100">{label}</span>
                  ))}
                </div>
              </div>
              <div className="border-l-2 border-sky-300 pl-5">
                <p className="text-xs font-bold tracking-[0.18em] text-sky-300">OFFICIAL CATALOG</p>
                <p className="mt-2 text-3xl font-bold">23 <span className="text-base font-semibold text-slate-300">품목</span></p>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-2" aria-label="제품 분류 선택">
              {g2bCategories.map((category) => {
                const count = category === "전체" ? g2bProducts.length : g2bProducts.filter((product) => product.category === category).length;
                const selected = activeProductCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveProductCategory(category);
                      setShowAllProducts(false);
                    }}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-sm font-bold transition ${
                      selected
                        ? "border-sky-300 bg-sky-300 text-[#0d2a43]"
                        : "border-white/15 bg-white/[0.04] text-slate-200 hover:border-sky-300/70 hover:bg-white/[0.08]"
                    }`}
                  >
                    {category}<span className={selected ? "text-[#315e83]" : "text-slate-400"}>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibleProducts.map((product) => (
                <article key={product.identificationNo} className="group flex flex-col overflow-hidden border border-white/10 bg-white text-slate-900 shadow-[0_18px_50px_rgba(0,0,0,0.12)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.2)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-white to-[#f2f5f7] p-5 sm:p-7">
                    <img
                      src={product.image}
                      alt={`${product.category} ${product.model} 나라장터 등록 제품`}
                      className={
                        product.model === "SJ-3-W"
                          ? "h-full w-full scale-[1.18] object-contain drop-shadow-[0_14px_24px_rgba(15,42,67,0.12)] transition duration-300 group-hover:scale-[1.22]"
                          : "h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(15,42,67,0.12)] transition duration-300 group-hover:scale-[1.045]"
                      }
                      loading="lazy"
                    />
                    <span className="absolute left-4 top-4 bg-[#153656] px-3 py-1.5 text-xs font-bold tracking-[0.08em] text-white">{product.category}</span>
                    <span className="absolute right-4 top-4 bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#315e83] shadow-sm">나라장터 등록</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold tracking-[0.15em] text-[#56748e]">MODEL</p>
                        <h3 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#153656]">{product.model}</h3>
                      </div>
                      <span className="text-xs font-medium text-slate-400">등록 {product.registeredAt}</span>
                    </div>
                    <p className="mt-4 min-h-12 text-sm leading-6 text-slate-600">{product.specification}</p>
                    <div className="mt-5 flex items-end justify-between gap-4 border-t border-slate-200 pt-5">
                      <div>
                        <p className="text-xs font-bold tracking-[0.12em] text-slate-400">MARKET REFERENCE</p>
                        <p className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-[#153656]">
                          {product.category === "차선분리대" || product.category === "시선유도봉"
                            ? "가격상담"
                            : `${({ "SJ-1-130DW": 25000, "SJ-1-130DY": 25000 } as Record<string, number>)[product.model] ?? product.referencePrice}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "원"}
                        </p>
                      </div>
                      <span className="rounded-sm bg-[#eef3f6] px-2.5 py-1.5 text-[11px] font-bold text-[#315e83]">기준가</span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-slate-400">제품별 기준가이며 수량·운송·설치 조건에 따라 최종 견적이 달라질 수 있습니다.</p>
                    <dl className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <dt className="font-semibold text-slate-500">물품식별번호</dt>
                        <dd className="font-display font-bold tracking-[0.04em] text-[#153656]">{product.identificationNo}</dd>
                      </div>
                    </dl>
                    <a
                      href={product.detailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-bold text-[#315e83] transition hover:text-[#153656]"
                    >
                      나라장터 공식 정보 확인 <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {activeProductCategory === "전체" && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllProducts((value) => !value)}
                  className="inline-flex items-center gap-3 rounded-sm border border-sky-300/60 px-6 py-3.5 text-sm font-bold text-sky-200 transition hover:bg-sky-300 hover:text-[#0d2a43]"
                >
                  {showAllProducts ? "대표 제품만 보기" : `전체 ${g2bProducts.length}개 등록 제품 펼쳐보기`}
                  <ArrowRight className={`h-4 w-4 transition ${showAllProducts ? "rotate-[-90deg]" : "rotate-90"}`} />
                </button>
              </div>
            )}

          </div>
        </section>

        <section className="bg-[#0d2a43] pb-24 lg:pb-32" aria-label="도로 현장 적용">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="relative min-h-[420px] overflow-hidden border border-white/10 bg-slate-950 shadow-[0_30px_80px_rgba(0,0,0,0.22)]">
              <img
                src="/assets/night-road-field.jpg"
                alt="서진테크 도로안전 제품이 적용된 야간 도로 현장"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071a2a]/95 via-[#071a2a]/66 to-[#071a2a]/12" />
              <div className="relative grid min-h-[420px] items-end gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:p-14">
                <div className="max-w-xl text-white">
                  <p className="text-xs font-bold tracking-[0.22em] text-sky-300">FIELD PROVEN SAFETY</p>
                  <h2 className="font-display mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">현장에서 확인되는<br />도로안전 제품</h2>
                  <p className="mt-5 max-w-lg text-base leading-7 text-slate-200 sm:text-lg">
                    야간 시인성과 도로 선형 유도를 고려한 제품으로 공공 현장의 안전한 이동 환경을 지원합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="scroll-mt-20 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker">PORTFOLIO</p>
                <h2 className="section-heading">주요 납품 실적</h2>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
                <Wrench className="h-5 w-5 text-[#315e83]" /> 현장 기준 실적 정보
              </div>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {[
                { image: "/assets/night-road-field.jpg", title: "야간 도로 안전시설 적용", tag: "ROAD SAFETY" },
                { image: "/assets/g2b/sj-3-w-25835711.jpg", title: "태양광 LED 도로표지병", tag: "SOLAR ROAD STUD" },
              ].map((item) => {
                const isNightGallery = item.title === "야간 도로 안전시설 적용";
                const isSolarGallery = item.title === "태양광 LED 도로표지병";
                const isClickableGallery = isNightGallery || isSolarGallery;

                const openGallery = () => {
                  if (isNightGallery) {
                    setNightGalleryIndex(0);
                    setNightGalleryOpen(true);
                  }
                  if (isSolarGallery) {
                    setSolarGalleryIndex(0);
                    setSolarGalleryOpen(true);
                  }
                };

                return (
                  <article
                    key={item.title}
                    onClick={isClickableGallery ? openGallery : undefined}
                    onKeyDown={(event) => {
                      if (isClickableGallery && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        openGallery();
                      }
                    }}
                    role={isClickableGallery ? "button" : undefined}
                    tabIndex={isClickableGallery ? 0 : undefined}
                    aria-label={
                      isNightGallery
                        ? "야간 도로 안전시설 적용 시공사진 갤러리 열기"
                        : isSolarGallery
                          ? "태양광 LED 도로표지병 시공제품 갤러리 열기"
                          : undefined
                    }
                    className={`group relative h-[360px] overflow-hidden bg-slate-900 ${
                      isClickableGallery ? "cursor-pointer focus:outline-none focus:ring-4 focus:ring-sky-300/50" : ""
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className={
                        item.title === "태양광 LED 도로표지병"
                          ? "absolute inset-0 h-full w-full object-cover object-center scale-[0.92] transition duration-500"
                          : "absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                      }
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071a2a]/90 via-[#071a2a]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-[11px] font-bold tracking-[0.18em] text-sky-200">{item.tag}</p>
                      <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                      <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-200">
                        <Camera className="h-4 w-4" /> 시공·제품 갤러리
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-10 overflow-x-auto border-t-2 border-[#153656]">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#f0f4f7] text-[#153656]">
                    <th className="px-5 py-4 font-bold">사업명</th>
                    <th className="px-5 py-4 font-bold">품명</th>
                    <th className="px-5 py-4 font-bold">규격</th>
                    <th className="px-5 py-4 text-right font-bold">수량</th>
                    <th className="px-5 py-4 text-right font-bold">기간</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((row) => (
                    <tr key={row[0]} className="border-b border-slate-200 transition hover:bg-slate-50">
                      <td className="px-5 py-4 font-semibold text-slate-800">{row[0]}</td>
                      <td className="px-5 py-4 text-slate-600">도로표지병</td>
                      <td className="px-5 py-4 font-medium text-slate-700">{row[2]}</td>
                      <td className="px-5 py-4 text-right text-slate-600">{row[3]}</td>
                      <td className="px-5 py-4 text-right text-slate-500">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="catalog" className="scroll-mt-20 bg-[#f6f8fa] py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid overflow-hidden border border-slate-200 bg-white lg:grid-cols-[1.15fr_0.85fr]">
              <div className="p-8 sm:p-12 lg:p-14">
                <p className="section-kicker">DOWNLOAD CENTER</p>
                <h2 className="font-display mt-4 text-4xl font-bold tracking-[-0.04em] text-[#153656] sm:text-5xl">제품 카탈로그 & 자료실</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                  제품 사양, 나라장터 등록정보, 인증 및 납품 상담에 필요한 자료를 한 곳에서 확인할 수 있도록 구성합니다.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openNaverMail("서진테크 제품 카탈로그 요청")}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#153656] px-6 py-3.5 font-bold text-white transition hover:bg-[#0e2943]"
                  >
                    <Download className="h-4 w-4" /> 카탈로그 요청
                  </button>
                  <a href="#products" className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3.5 font-bold text-[#153656] transition hover:border-[#153656]">
                    <FileText className="h-4 w-4" /> 등록제품 보기
                  </a>
                </div>
              </div>
              <div className="relative min-h-80 bg-[#0d2a43] p-8 text-white sm:p-12">
                <div className="absolute inset-0 industrial-grid opacity-15" />
                <div className="relative">
                  <p className="text-xs font-bold tracking-[0.2em] text-sky-300">SEOJIN TECH CATALOG</p>
                  <p className="mt-6 text-3xl font-bold leading-tight">공공조달 영업에 필요한<br/>핵심 자료를 빠르게.</p>
                  <div className="mt-10 space-y-4 text-sm text-slate-200">
                    {["나라장터 등록제품", "제품 규격 및 사양", "시공·납품 실적", "인증·회사자료"].map((item) => (
                      <div key={item} className="flex items-center gap-3 border-b border-white/10 pb-4">
                        <CheckCircle2 className="h-4 w-4 text-sky-300" /> {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-[#edf3f6] py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.86fr_1.14fr] lg:px-8">
            <div>
              <p className="section-kicker">CONTACT</p>
              <h2 className="section-heading">제품과 납품에 대해<br />편하게 문의하세요.</h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">도로안전 제품, 용접철망, 관급 납품과 현장 적용에 관한 문의를 확인해 드립니다.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="tel:061-453-3330" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#153656] px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#0e2943]">
                  <Phone className="h-4 w-4" /> 전화 바로걸기
                </a>
                <button
                  type="button"
                  onClick={() => openNaverMail("서진테크 제품·납품 문의")}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#153656]/25 bg-white px-6 py-3.5 font-bold text-[#153656] transition hover:border-[#153656]"
                >
                  <Mail className="h-4 w-4" /> 이메일 보내기
                </button>
              </div>
            </div>

            <div className="bg-white p-7 shadow-[0_20px_60px_rgba(15,42,67,0.08)] sm:p-10">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <p className="info-label">상호</p>
                  <p className="info-value">(유)서진테크</p>
                </div>
                <div>
                  <p className="info-label">대표</p>
                  <p className="info-value">강민지</p>
                </div>
                <div>
                  <p className="info-label">사업자등록번호</p>
                  <p className="info-value">432-88-03615</p>
                </div>
                <div>
                  <p className="info-label">전화</p>
                  <a href="tel:061-453-3330" className="info-value hover:text-[#315e83]">061-453-3330</a>
                </div>
                <div className="sm:col-span-2">
                  <p className="info-label">이메일</p>
                  <button type="button" onClick={() => openNaverMail("서진테크 제품·납품 문의")} className="info-value text-left hover:text-[#315e83]">sjtk03615@naver.com</button>
                </div>
                <div className="border-t border-slate-200 pt-7 sm:col-span-2">
                  <p className="info-label flex items-center gap-2"><MapPin className="h-4 w-4" /> 주소</p>
                  <p className="info-value">전라남도 무안군 청계면 청계공단길 48, B·C동</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {nightGalleryOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={() => setNightGalleryOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="야간 도로 안전시설 적용 시공사진"
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-lg bg-[#081e30] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 text-white">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-sky-300">ROAD SAFETY GALLERY</p>
                <h3 className="mt-1 text-lg font-bold sm:text-xl">야간 도로 안전시설 적용</h3>
              </div>
              <button
                type="button"
                onClick={() => setNightGalleryOpen(false)}
                className="rounded-full border border-white/15 p-2 text-white transition hover:bg-white/10"
                aria-label="갤러리 닫기"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
              <img
                src={nightGalleryImages[nightGalleryIndex]}
                alt={`야간 도로 안전시설 시공사진 ${nightGalleryIndex + 1}`}
                className="max-h-[68vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setNightGalleryIndex((current) => (current - 1 + nightGalleryImages.length) % nightGalleryImages.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-4 py-3 font-bold text-white transition hover:bg-black/80"
                aria-label="이전 사진"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() =>
                  setNightGalleryIndex((current) => (current + 1) % nightGalleryImages.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-4 py-3 font-bold text-white transition hover:bg-black/80"
                aria-label="다음 사진"
              >
                ›
              </button>

              <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white">
                {nightGalleryIndex + 1} / {nightGalleryImages.length}
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 bg-[#0d2a43] p-3 sm:p-4">
              {nightGalleryImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setNightGalleryIndex(index)}
                  className={`overflow-hidden rounded border-2 transition ${
                    index === nightGalleryIndex ? "border-sky-300" : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                  aria-label={`시공사진 ${index + 1} 보기`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-16 w-full object-cover sm:h-20"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {solarGalleryOpen && (
        <div
          className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={() => setSolarGalleryOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="태양광 LED 도로표지병 시공제품 갤러리"
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-lg bg-[#081e30] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 text-white">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-sky-300">SOLAR ROAD STUD GALLERY</p>
                <h3 className="mt-1 text-lg font-bold sm:text-xl">태양광 LED 도로표지병 시공제품 갤러리</h3>
              </div>
              <button
                type="button"
                onClick={() => setSolarGalleryOpen(false)}
                className="rounded-full border border-white/15 p-2 text-white transition hover:bg-white/10"
                aria-label="갤러리 닫기"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
              <img
                src={solarGalleryImages[solarGalleryIndex]}
                alt={`태양광 LED 도로표지병 시공사진 ${solarGalleryIndex + 1}`}
                className="max-h-[68vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setSolarGalleryIndex((current) => (current - 1 + solarGalleryImages.length) % solarGalleryImages.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-4 py-3 font-bold text-white transition hover:bg-black/80"
                aria-label="이전 사진"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() =>
                  setSolarGalleryIndex((current) => (current + 1) % solarGalleryImages.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-4 py-3 font-bold text-white transition hover:bg-black/80"
                aria-label="다음 사진"
              >
                ›
              </button>

              <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white">
                {solarGalleryIndex + 1} / {solarGalleryImages.length}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 bg-[#0d2a43] p-3 sm:grid-cols-7 sm:p-4">
              {solarGalleryImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSolarGalleryIndex(index)}
                  className={`overflow-hidden rounded border-2 transition ${
                    index === solarGalleryIndex ? "border-sky-300" : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                  aria-label={`태양광 LED 도로표지병 시공사진 ${index + 1} 보기`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-16 w-full object-cover sm:h-20"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <footer className="bg-[#081e30] py-10 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <img src={assets.symbol} alt="" className="h-14 w-auto max-w-[210px] object-contain" />
            <div>
              <p className="text-lg font-extrabold tracking-[-0.03em] text-white">(유)서진테크</p>
              <p className="mt-1 text-xs">도로안전 및 건자재 전문기업 · 나라장터 등록 23품목</p>
            </div>
          </div>
          <div className="text-sm leading-6 md:text-right">
            <p>대표 강민지 · 사업자등록번호 432-88-03615</p>
            <p className="text-slate-500">© 2026 SEOJIN TECH. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
