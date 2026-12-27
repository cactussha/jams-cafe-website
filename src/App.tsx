import { useState, useEffect } from 'react';
import { bestSellers, menuCategories, galleryItems } from './data/menuData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

type NavId = (typeof NAV_ITEMS)[number]['id'];

export default function App() {
  const [activeNav, setActiveNav] = useState<NavId>('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id as NavId);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#fffdf9] text-[#302018] font-sans">
      {/* 1. Navigation */}
      <header className="sticky top-0 z-40 w-full bg-[#fffdf9]/95 backdrop-blur-sm border-b border-[#e9ddce]/70">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-y-3 px-6 py-[14px] md:px-12 lg:px-[104px]">
          <a
            href="#home"
            onClick={() => setActiveNav('home')}
            className="flex items-center gap-[11px] shrink-0"
          >
            <img
              src="/assets/logo.png"
              alt="Jam’s Cafe logo"
              className="size-[44px] rounded-full object-cover"
            />
            <span className="font-serif text-[24px] leading-[31.2px] text-[#302018] whitespace-nowrap">
              Jam’s Cafe
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="order-3 flex w-full items-center justify-center gap-7 border-t border-[#e9ddce]/70 pt-3 md:order-2 md:w-auto md:gap-[36px] md:border-t-0 md:pt-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveNav(item.id)}
                  className={`flex flex-col items-start gap-[3px] text-[13px] font-semibold leading-[16.9px] transition-colors ${
                    isActive
                      ? 'text-[#824629]'
                      : 'text-[#302018] hover:text-[#824629]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-px w-full transition-opacity ${
                      isActive ? 'bg-[#824629] opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            onClick={() => setActiveNav('contact')}
            className="order-2 md:order-3 inline-flex items-center gap-[11px] rounded-[8px] bg-[#824629] px-[18px] py-[13px] text-[13px] font-semibold leading-[16.9px] text-[#fffdf9] transition-colors hover:bg-[#6e3a21] whitespace-nowrap"
          >
            <span>Find us</span>
            <span className="text-[15px] leading-[19.5px]" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </header>

      <main>
        {/* 2. Hero */}
        <section
          id="home"
          className="relative w-full overflow-hidden bg-[#332017] min-h-[560px] lg:h-[646px] flex items-center"
        >
          <img
            src="/assets/hero-wide.png"
            alt="Iced caramel coffee and milk tea with pearls on a warm wooden counter"
            className="absolute inset-0 size-full object-cover object-center pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(90deg, rgba(45, 27, 19, 0.98) 0%, rgba(45, 27, 19, 0.89) 43%, rgba(45, 27, 19, 0.23) 69%, rgba(45, 27, 19, 0.04) 100%)',
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 md:px-12 lg:px-[104px] lg:py-[60px]">
            <div className="flex max-w-[650px] flex-col items-start gap-[18px]">
              <div className="flex items-center gap-[9px]">
                <span className="h-px w-[22px] bg-[#f0cc9e] shrink-0" />
                <p className="text-[11px] font-semibold leading-[14.3px] tracking-[0.18em] text-[#f3d0a9] uppercase">
                  NEIGHBORHOOD CAFE &nbsp;/&nbsp; MALIGAYA
                </p>
              </div>

              <h1 className="font-serif font-normal text-[54px] leading-[1.06] sm:text-[68px] lg:text-[87px] lg:leading-[92.22px]">
                <span className="block text-[#fffdf9]">Good sips.</span>
                <span className="block italic text-[#f2d3ad] lg:leading-[93.96px]">
                  Better days.
                </span>
              </h1>

              <p className="max-w-[420px] text-[16px] lg:text-[17px] leading-[26.35px] text-[#f6e6d6]">
                Coffee, milk tea, and something sweet. Take a little break at your
                neighborhood cafe in Maligaya.
              </p>

              <a
                href="#menu"
                onClick={() => setActiveNav('menu')}
                className="inline-flex items-center gap-[11px] rounded-[8px] bg-[#f8e5cc] px-[18px] py-[13px] text-[13px] font-semibold leading-[16.9px] text-[#332017] transition-colors hover:bg-[#f2d6b1] whitespace-nowrap"
              >
                <span>Explore the menu</span>
                <span className="text-[15px] leading-[19.5px]" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. Best Sellers */}
        <section className="w-full bg-[#faf4ea]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-[34px] px-6 py-14 md:px-12 lg:px-[104px] lg:py-[78px]">
            <div className="flex flex-col gap-[9px]">
              <p className="text-[11px] font-semibold leading-[14.3px] tracking-[0.18em] text-[#824629] uppercase">
                01 &nbsp;/&nbsp; HOUSE FAVORITES
              </p>
              <h2 className="font-serif font-normal text-[38px] leading-[1.14] md:text-[46px] lg:text-[53px] lg:leading-[60.42px] text-[#302018]">
                Best Sellers
              </h2>
              <p className="text-[15px] leading-[21.75px] text-[#655148]">
                Three favorites to try on your first visit.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
              {bestSellers.map((drink) => (
                <article
                  key={drink.id}
                  className="flex flex-col overflow-hidden rounded-[14px] border border-[#e9ddce] bg-[#fffdf9] transition-shadow hover:shadow-md"
                >
                  <div className="h-[224px] w-full overflow-hidden">
                    <img
                      src={drink.image}
                      alt={drink.name}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-[7px] px-[20px] py-[16px]">
                    <p className="text-[11px] font-semibold leading-[14.3px] tracking-[0.18em] text-[#824629] uppercase">
                      {drink.category}
                    </p>
                    <h3 className="font-serif font-normal text-[26px] leading-[31.2px] text-[#302018]">
                      {drink.name}
                    </h3>
                    <p className="text-[13px] font-semibold leading-[16.9px] text-[#824629]">
                      {drink.price}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Full Menu */}
        <section id="menu" className="w-full bg-[#f2e8da] scroll-mt-20">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-[34px] px-6 py-14 md:px-12 lg:px-[104px] lg:py-[76px]">
            <div className="flex flex-col gap-[9px]">
              <p className="text-[11px] font-semibold leading-[14.85px] tracking-[0.16em] text-[#824629] uppercase">
                02 &nbsp;/&nbsp; THE FULL MENU
              </p>
              <h2 className="font-serif font-normal text-[38px] leading-[1.12] md:text-[46px] lg:text-[53px] lg:leading-[59.36px] text-[#302018]">
                Find your usual.
              </h2>
              <p className="text-[15px] leading-[22.5px] text-[#655148]">
                Coffee, tea, and a few good things to eat. All prices are in
                Philippine pesos.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
              {menuCategories.map((cat) => (
                <article
                  key={cat.id}
                  className="flex flex-col overflow-hidden rounded-[14px] border border-[#e9ddce] bg-[#fffdf9]"
                >
                  <div
                    className="relative h-[127px] w-full shrink-0 overflow-hidden"
                    style={cat.imageBg ? { backgroundColor: cat.imageBg } : undefined}
                  >
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className={`size-full ${
                        cat.fit === 'contain' ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-[10px] px-[20px] py-[19px]">
                    <div className="flex flex-col gap-[3px]">
                      <h3 className="font-serif font-normal text-[25px] leading-[29.5px] text-[#302018]">
                        {cat.title}
                      </h3>
                      <p className="text-[12px] font-semibold leading-[16.2px] text-[#655148]">
                        {cat.subtitle}
                      </p>
                    </div>

                    <ul className="flex flex-col">
                      {cat.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-start justify-between gap-[10px] border-t border-[#e9ddce] py-[7px] text-[13px] leading-[17.29px]"
                        >
                          <span className="text-[#302018]">{item.name}</span>
                          <span className="shrink-0 font-semibold text-[#824629] whitespace-nowrap">
                            {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {cat.notes && cat.notes.length > 0 && (
                      <div className="text-[12px] leading-[18px] text-[#655148]">
                        {cat.notes.map((note) => (
                          <p key={note}>{note}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. About */}
        <section id="about" className="w-full bg-[#fffdf9] scroll-mt-20">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-12 md:px-12 lg:gap-[70px] lg:px-[104px] lg:py-[84px]">
            <div className="flex flex-col gap-[6px]">
              <div className="h-[280px] sm:h-[340px] lg:h-[386px] w-full overflow-hidden rounded-[14px]">
                <img
                  src="/assets/jams-cafe-storefront.jpg"
                  alt="Jam’s Cafe storefront in Maligaya"
                  className="size-full object-cover object-center"
                />
              </div>
              <p className="text-[11px] leading-[14.85px] text-[#655148]">
                Jam’s Cafe · Maligaya
              </p>
            </div>

            <div className="flex flex-col items-start gap-[14px]">
              <p className="text-[11px] font-semibold leading-[14.85px] tracking-[0.16em] text-[#824629] uppercase">
                03 &nbsp;/&nbsp; ABOUT US
              </p>
              <h2 className="font-serif font-normal text-[40px] leading-[1.13] md:text-[46px] lg:text-[56px] lg:leading-[63.28px] text-[#302018]">
                <span className="block">Your little corner</span>
                <span className="block">of Maligaya.</span>
              </h2>
              <p className="max-w-[430px] text-[15px] leading-[24px] text-[#655148]">
                Jam’s Cafe is a small neighborhood coffee and milk tea shop along
                Ilang-Ilang St. in Maligaya, Quezon City. Stop by for an iced
                coffee on a warm day, share a waffle with a friend, or take your
                favorite milk tea to go.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Gallery */}
        <section className="w-full bg-[#faf4ea]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-[30px] px-6 py-14 md:px-12 lg:px-[104px] lg:py-[74px]">
            <div className="flex flex-col gap-[9px]">
              <p className="text-[11px] font-semibold leading-[14.85px] tracking-[0.16em] text-[#824629] uppercase">
                04 &nbsp;/&nbsp; THE GALLERY
              </p>
              <h2 className="font-serif font-normal text-[36px] leading-[1.14] md:text-[44px] lg:text-[51px] lg:leading-[58.14px] text-[#302018]">
                A few things to look forward to.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
              {galleryItems.map((item) => (
                <figure key={item.id} className="flex flex-col gap-[8px]">
                  <div className="h-[240px] lg:h-[265px] w-full overflow-hidden rounded-[12px]">
                    <img
                      src={item.image}
                      alt={item.caption}
                      className={`size-full object-cover transition-transform duration-300 hover:scale-[1.03] ${
                        item.id === 'gallery-shop' ? 'object-[50%_35%]' : 'object-center'
                      }`}
                    />
                  </div>
                  <figcaption className="text-[12px] font-semibold leading-[16.2px] text-[#655148]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Contact */}
        <section id="contact" className="w-full bg-[#faf4ea] scroll-mt-20">
          <div className="mx-auto max-w-[1440px] px-6 pb-16 md:px-12 lg:px-[104px] lg:pb-[72px]">
            <div className="grid grid-cols-1 items-center gap-10 rounded-[16px] bg-[#332017] px-7 py-10 md:grid-cols-2 md:gap-12 md:px-10 md:py-12 lg:gap-[75px] lg:px-[52px] lg:py-[48px]">
              <div className="flex flex-col items-start gap-[10px]">
                <p className="text-[11px] font-semibold leading-[14.85px] tracking-[0.16em] text-[#f0c8a4] uppercase">
                  05 &nbsp;/&nbsp; COME SAY HELLO
                </p>
                <h2 className="font-serif font-normal text-[36px] leading-[1.14] md:text-[42px] lg:text-[49px] lg:leading-[55.86px] text-[#fffdf9]">
                  See you in Maligaya.
                </h2>
                <p className="text-[14px] leading-[21px] text-[#f9ead6]">
                  Ask us about today’s menu or plan your next visit.
                </p>
              </div>

              <div className="flex flex-col items-start gap-[12px]">
                <p className="text-[11px] font-semibold leading-[14.85px] tracking-[0.16em] text-[#f0c8a4] uppercase">
                  FIND US
                </p>
                <p className="text-[17px] font-semibold leading-[22.95px] text-[#fffdf9]">
                  Ilang-Ilang St., Maligaya, Quezon City
                </p>
                <p className="text-[13px] leading-[17.55px] text-[#f9ead6]">
                  Open daily · 8:00 AM – 11:00 PM
                </p>
                <p className="text-[13px] leading-[17.55px] text-[#f9ead6]">
                  Jam’s Cafe on Facebook
                </p>

                <div className="flex flex-wrap items-center gap-[8px] pt-1">
                  <a
                    href="https://m.me/61563109427159"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-[10px] rounded-[8px] bg-[#fae7cd] px-[16px] py-[13px] text-[13px] font-semibold leading-[17.55px] text-[#332017] transition-colors hover:bg-[#f2d6b1]"
                  >
                    <span>Messenger</span>
                    <span className="text-[15px] leading-[20.25px]" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61563109427159"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-[10px] rounded-[8px] border border-[#a8856d] px-[16px] py-[13px] text-[13px] font-semibold leading-[17.55px] text-[#fffdf9] transition-colors hover:bg-white/10"
                  >
                    <span>Facebook</span>
                    <span className="text-[15px] leading-[20.25px]" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="w-full bg-[#291b15]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-[32px] px-6 py-[48px] md:px-12 lg:px-[104px]">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            {/* Brand */}
            <div className="flex flex-col gap-[12px] md:col-span-5">
              <div className="flex items-center gap-[12px]">
                <img
                  src="/assets/logo.png"
                  alt="Jam’s Cafe logo"
                  className="size-[42px] rounded-full object-cover"
                />
                <div className="flex flex-col gap-[2px]">
                  <span className="font-serif text-[22px] leading-[28.6px] text-[#fffdf9]">
                    Jam’s Cafe
                  </span>
                  <span className="text-[12px] leading-[16.2px] text-[#ead3b9]">
                    Neighborhood Cafe · Maligaya
                  </span>
                </div>
              </div>
              <p className="max-w-[300px] text-[13px] leading-[20px] text-[#ead3b9]/90">
                Coffee, milk tea, waffles, and savory bites. Stop by for a quick
                break or message us to order ahead.
              </p>
            </div>

            {/* Contact Details */}
            <div className="flex flex-col gap-[10px] md:col-span-4">
              <p className="text-[11px] font-semibold leading-[14.85px] tracking-[0.16em] text-[#f0c8a4] uppercase">
                Contact Details
              </p>
              <ul className="flex flex-col gap-[10px] text-[13px] leading-[19px] text-[#ead3b9]">
                <li>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Ilang-Ilang+St.+Maligaya+Quezon+City"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-[10px] text-[#fffdf9] transition-colors hover:text-[#f0c8a4]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-[2px] size-[15px] shrink-0 text-[#f0c8a4]"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>Ilang-Ilang St., Maligaya, Quezon City</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:09179697037"
                    className="inline-flex items-center gap-[10px] text-[#fffdf9] transition-colors hover:text-[#f0c8a4]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-[15px] shrink-0 text-[#f0c8a4]"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>0917 969 7037</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:jezreelabesamis2@gmail.com"
                    className="inline-flex items-center gap-[10px] text-[#fffdf9] transition-colors hover:text-[#f0c8a4] break-all"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-[15px] shrink-0 text-[#f0c8a4]"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span>jezreelabesamis2@gmail.com</span>
                  </a>
                </li>
                <li className="flex items-center gap-[10px]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[15px] shrink-0 text-[#f0c8a4]"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>Open daily · 8:00 AM – 11:00 PM</span>
                </li>
                <li className="text-[12px] text-[#ead3b9]/80 pt-1">
                  Dine-in &amp; Takeout
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col gap-[10px] md:col-span-3 md:items-end">
              <div className="flex flex-col gap-[10px]">
                <p className="text-[11px] font-semibold leading-[14.85px] tracking-[0.16em] text-[#f0c8a4] uppercase">
                  Explore
                </p>
                <nav
                  aria-label="Footer navigation"
                  className="flex flex-col gap-[8px] text-[13px] font-medium leading-[18px] text-[#fffdf9]"
                >
                  <a href="#home" className="transition-colors hover:text-[#f0c8a4]">
                    Home
                  </a>
                  <a href="#menu" className="transition-colors hover:text-[#f0c8a4]">
                    Full Menu
                  </a>
                  <a href="#about" className="transition-colors hover:text-[#f0c8a4]">
                    About Us
                  </a>
                  <a href="#contact" className="transition-colors hover:text-[#f0c8a4]">
                    Find Us
                  </a>
                </nav>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-[#655043]" />

          <div className="flex flex-col items-start justify-between gap-2 text-[12px] leading-[16.2px] text-[#ead3b9] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Jam’s Cafe. All rights reserved.</p>
            <p className="text-[#ead3b9]/80">
              Ilang-Ilang St., Maligaya, Quezon City
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
