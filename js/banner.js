const Banner = (() => {
  const CAMPAIGNS = [
    {
      id: 'gg-ny2027',
      href: 'https://greengarden.al/?utm_source=tiranabus.al&utm_medium=banner&utm_campaign=ny2027',
      alt: 'Green Garden – Ndërrimi i Viteve 2027, 31 Dhjetor, 20:00',
      from: '2026-12-05T00:00:00+01:00',
      to: '2027-01-01T00:00:00+01:00',
      sizes: [
        { w: 728, h: 90, src: 'img/ads/gg-ny2027-728x90.webp' },
        { w: 468, h: 60, src: 'img/ads/gg-ny2027-468x60.webp' },
        { w: 320, h: 50, src: 'img/ads/gg-ny2027-320x50.webp' }
      ]
    }
  ];

  const live = (c, now) => now >= Date.parse(c.from) && now < Date.parse(c.to);
  const fit = (c, width) => c.sizes.filter(s => s.w <= width).sort((a, b) => b.w - a.w)[0] || null;

  function pick(list, now, width, rnd = Math.random) {
    const act = list.filter(c => live(c, now) && fit(c, width));
    if (!act.length) return null;
    const c = act[Math.floor(rnd() * act.length) % act.length];
    return { campaign: c, size: fit(c, width) };
  }

  return { CAMPAIGNS, live, fit, pick };
})();
if (typeof module !== 'undefined') module.exports = Banner;
