const Banner = (() => {
  const CAMPAIGNS = [
    {
      id: 'gg-ny2027',
      langs: ['sq'],
      href: 'https://greengarden.al/?utm_source=tiranabus.al&utm_medium=banner&utm_campaign=ny2027',
      alt: 'Green Garden – Ndërrimi i Viteve 2027, 31 Dhjetor, 20:00',
      from: '2026-12-05T00:00:00+01:00',
      to: '2027-01-01T00:00:00+01:00',
      sizes: [
        { w: 728, h: 90, src: 'img/promo/gg-ny2027-wide.webp' },
        { w: 468, h: 60, src: 'img/promo/gg-ny2027-mid.webp' },
        { w: 320, h: 50, src: 'img/promo/gg-ny2027-slim.webp' }
      ]
    },
    {
      id: 'besaweb-2027',
      langs: ['sq'],
      href: 'https://besaweb.al/?utm_source=tiranabus.al&utm_medium=banner&utm_campaign=besaweb2027',
      alt: 'BesaWeb – faqe interneti për biznesin tuaj, propozim falas',
      from: '2027-01-01T00:00:00+01:00',
      to: '2028-01-01T00:00:00+01:00',
      sizes: [
        { w: 728, h: 90, src: 'img/promo/besaweb-wide.webp' },
        { w: 468, h: 60, src: 'img/promo/besaweb-mid.webp' },
        { w: 320, h: 50, src: 'img/promo/besaweb-slim.webp' }
      ]
    }
  ];

  const live = (c, now) => now >= Date.parse(c.from) && now < Date.parse(c.to);
  const ok = (c, now, lang) => live(c, now) && (!c.langs || c.langs.includes(lang));
  const any = (list, now, lang) => list.some(c => ok(c, now, lang));
  const fit = (c, width) => c.sizes.filter(s => s.w <= width).sort((a, b) => b.w - a.w)[0] || null;

  function pick(list, now, width, lang, rnd = Math.random) {
    const act = list.filter(c => ok(c, now, lang) && fit(c, width));
    if (!act.length) return null;
    const c = act[Math.floor(rnd() * act.length) % act.length];
    return { campaign: c, size: fit(c, width) };
  }

  return { CAMPAIGNS, live, fit, any, pick };
})();
if (typeof module !== 'undefined') module.exports = Banner;
