export default function CTACards() {
  return (
    <section className="cta-cards-section pt-[50px]">
      <div className="overflow-hidden relative py-[20px]">
        <div className="cta-cards-grid w-[calc(100%+80px)] md:w-full translate-x-[-40px] md:translate-x-0 grid grid-cols-4 gap-[20px]">
          {/* Row 1 PC, tablet */}
          <div className="cta-card h-[216px] cta-card-empty bg-neutral-200 rounded-[16px] rounded-l-none"></div>
          <div className="cta-card h-[216px] rounded-[16px] col-start-2 col-end-4 md:col-end-3 px-[20px] py-[30px] lg:py-[20px] bg-black flex flex-col items-center justify-between lg:justify-center gap-[20px]">
            <div className="cta-card-text font-sans-paragraph font-semibold text-[18px] lg:text-[20px] leading-7 text-white text-center">
              Ikuti Perkembangan Website Degamon
            </div>
            <a
              href="https://whatsapp.com/channel/0029Vb6A7hFH5JLvy6mJ5a3w"
              target="_blank"
              className="cta-card-btn font-sans-paragraph font-semibold text-xs leading-4 text-black px-[16px] py-[8px] rounded-[4px] bg-white text-center hover:bg-neutral-100 active:scale-95 transition-all duration-300">
              Gabung Channel WhatsApp
            </a>
          </div>
          <div className="cta-card md:hidden h-[216px] cta-card-empty bg-neutral-200 rounded-[16px] rounded-r-none"></div>
          <div className="cta-card md:hidden h-[216px] cta-card-empty bg-neutral-200 rounded-[16px] rounded-l-none"></div>
          <div className="cta-card h-[216px] rounded-[16px] col-start-2 md:col-start-3 col-end-4 px-[20px] py-[30px] lg:py-[20px] bg-blue-500 flex flex-col items-center justify-between lg:justify-center gap-[20px]">
            <div className="cta-card-text font-sans-paragraph font-semibold text-[18px] lg:text-[20px] leading-7 text-white text-center">
              Desain Degamon unikmu, biarkan dunia membelinya!
            </div>
            <button className="cta-card-btn font-sans-paragraph font-semibold text-xs leading-4 text-black px-[16px] py-[8px] rounded-[4px] bg-white text-center hover:bg-neutral-100 active:scale-95 transition-all duration-300">
              Mulai Berkreasi
            </button>
          </div>
          <div className="cta-card h-[216px] cta-card-empty bg-neutral-200 rounded-[16px] rounded-r-none"></div>

          {/* Row 2 PC, tablet */}
          <div className="cta-card h-[216px] cta-card-empty bg-neutral-200 rounded-[16px] rounded-l-none"></div>
          <div className="cta-card h-[216px] rounded-[16px] col-start-2 col-end-4 px-[20px] py-[30px] lg:py-[20px] bg-red-500 flex flex-col items-center justify-between md:justify-center gap-[20px]">
            <div className="cta-card-text-wrapper flex flex-col gap-[6px] justify-center">
              <div className="cta-card-text font-sans-paragraph font-semibold text-[18px] md:text-[24px] lg:text-[30px] leading-7 md:leading-8 lg:leading-9 text-white text-center">
                Buat dan Kumpulkan Monster Favoritmu
              </div>
              <div className="cta-card-subtext hidden md:block font-sans-paragraph font-medium text-xs lg:text-sm leading-4 lg:leading-5 text-white text-center">
                Degamon menyatukan seni dan kreator dalam satu platform
              </div>
            </div>
            <button className="cta-card-btn font-sans-paragraph font-semibold text-xs leading-4 text-black px-[16px] py-[8px] rounded-[4px] bg-white text-center hover:bg-neutral-100 active:scale-95 transition-all duration-300">
              Mulai Kumpulkan
            </button>
          </div>
          <div className="cta-card h-[216px] cta-card-empty bg-neutral-200 rounded-[16px] rounded-r-none"></div>
        </div>
      </div>
    </section>
  );
}
