const PILLARS = [
  {
    title: 'Odun Təndiri və Manqal',
    detail: 'Quzu səbəti, bütöv quzu, Zaqatala kababı və palıd kömüründə ustalıqla hazırlanan təamlar.',
  },
  {
    title: 'Samovar Çay Mərasimi',
    detail: 'Dağ otları, ev mürəbbələri və mis samovarla axşam söhbətlərinin əvəzsiz ritmi.',
  },
  {
    title: 'Memarlıq Butik Otaqları',
    detail: 'Təbii əhəngdaşı, isti qoz ağacı və meşə mənzərəli sakit gecələmə təcrübəsi.',
  },
  {
    title: 'Keyfiyyət və Ləzzət Siz Üçün',
    detail: 'Yerli fermer məhsulları, mövsümi salatlar və hər masaya fərdi qonaqpərvərlik yanaşması.',
  },
];

export function ExperienceSection() {
  return (
    <section id="felsefe" className="bg-[#F4EFE6] py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.08] tracking-[-0.02em] text-[#1C1B18]">
              Keyfiyyət və ləzzət
              <br />
              <span className="italic text-[#9A7B4F]">siz üçün.</span>
            </h2>

            <p className="mt-7 text-[15px] leading-[1.75] text-[#5A564D]">
              TALA təkcə restoran və ya otel deyil — vaxtın yavaşladığı, təndir ətrinin dağ havasına
              qarışdığı, hər detalın sakit zərifliklə düşünüldüyü bir məkandır. Səhər kənd qaymağı və
              isti təndir çörəyi ilə başlayan gün, axşam şam işığında Azərbaycan şərabları və manqal
              təamları ilə tamamlanır.
            </p>

            <div className="mt-10 divide-y divide-[#1C1B18]/12 border-y border-[#1C1B18]/12">
              {PILLARS.map((pillar) => (
                <div key={pillar.title} className="py-5">
                  <h3 className="text-[14px] font-semibold tracking-[0.02em] text-[#1C1B18]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A564D]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl bg-[#EAE2D3]">
              <img
                src="/images/dining-hall.jpg"
                alt="TALA Restaurant əsas zalı"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#5A564D]">
              <span>Əsas Restoran Zalı — Axşam Servisi</span>
              <span className="tabular-price text-[#9A7B4F]">260+ seçilmiş mətbəx və bar pozisiyası</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
