const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const Banner = require('../js/banner.js');

const ROOT = path.join(__dirname, '..');
const C = { id: 'x', href: 'https://example.com', alt: 'x', from: '2026-12-05T00:00:00+01:00', to: '2027-01-01T00:00:00+01:00', sizes: [{ w: 320, h: 50, src: 'a' }, { w: 728, h: 90, src: 'c' }, { w: 468, h: 60, src: 'b' }] };

test('Banner.live: od včetně, do vyjma (Europe/Tirane)', () => {
  assert.equal(Banner.live(C, Date.parse('2026-12-04T23:59:59+01:00')), false);
  assert.equal(Banner.live(C, Date.parse('2026-12-05T00:00:00+01:00')), true);
  assert.equal(Banner.live(C, Date.parse('2026-12-31T23:59:59+01:00')), true);
  assert.equal(Banner.live(C, Date.parse('2027-01-01T00:00:00+01:00')), false);
});

test('Banner.fit: největší velikost, která se vejde', () => {
  assert.equal(Banner.fit(C, 1200).w, 728);
  assert.equal(Banner.fit(C, 728).w, 728);
  assert.equal(Banner.fit(C, 727).w, 468);
  assert.equal(Banner.fit(C, 468).w, 468);
  assert.equal(Banner.fit(C, 467).w, 320);
  assert.equal(Banner.fit(C, 320).w, 320);
  assert.equal(Banner.fit(C, 319), null);
});

test('Banner.pick: mimo termín nebo bez místa nic, jinak kampaň a velikost', () => {
  const now = Date.parse('2026-12-20T12:00:00+01:00');
  assert.equal(Banner.pick([C], Date.parse('2027-02-01T00:00:00+01:00'), 800), null);
  assert.equal(Banner.pick([C], now, 300), null);
  assert.equal(Banner.pick([], now, 800), null);
  const r = Banner.pick([C], now, 500);
  assert.equal(r.campaign, C);
  assert.equal(r.size.w, 468);
});

test('Banner.pick: z více aktivních kampaní vybírá podle náhody, neaktivní přeskočí', () => {
  const old = { ...C, id: 'old', to: '2026-12-01T00:00:00+01:00' }, b = { ...C, id: 'b' };
  const now = Date.parse('2026-12-20T12:00:00+01:00');
  assert.equal(Banner.pick([old, C, b], now, 800, 'sq', () => 0).campaign.id, 'x');
  assert.equal(Banner.pick([old, C, b], now, 800, 'sq', () => 0.99).campaign.id, 'b');
});

test('Banner: kampaň s langs se zobrazí jen v daném jazyce', () => {
  const sq = { ...C, langs: ['sq'] };
  const now = Date.parse('2026-12-20T12:00:00+01:00');
  assert.equal(Banner.any([sq], now, 'sq'), true);
  assert.equal(Banner.any([sq], now, 'en'), false);
  assert.equal(Banner.any([sq], now, undefined), false);
  assert.equal(Banner.any([sq], Date.parse('2027-02-01T00:00:00+01:00'), 'sq'), false);
  assert.equal(Banner.pick([sq], now, 800, 'sq').campaign, sq);
  assert.equal(Banner.pick([sq], now, 800, 'cs'), null);
  assert.equal(Banner.pick([C], now, 800, 'cs').campaign, C);
  assert.equal(Banner.pick([sq, C], now, 800, 'en', () => 0).campaign, C);
});

test('Banner.CAMPAIGNS: Green Garden jen v albánštině', () => {
  const gg = Banner.CAMPAIGNS.find(c => c.id === 'gg-ny2027');
  assert.deepEqual(gg.langs, ['sq']);
});

test('Banner.CAMPAIGNS: platná konfigurace a existující obrázky 2× velikosti', () => {
  const ids = new Set();
  for (const c of Banner.CAMPAIGNS) {
    assert.ok(!ids.has(c.id), 'duplicitní id ' + c.id);
    ids.add(c.id);
    assert.match(c.href, /^https:\/\//);
    assert.ok(c.alt.length > 5);
    assert.ok(Date.parse(c.from) < Date.parse(c.to));
    assert.ok(Math.min(...c.sizes.map(s => s.w)) <= 320, 'chybí varianta pro telefon');
    for (const s of c.sizes) {
      assert.ok([[728, 90], [468, 60], [320, 50], [300, 250]].some(([w, h]) => w === s.w && h === s.h), 'neobvyklá velikost');
      assert.match(s.src, /^img\/promo\/[\w.-]+\.webp$/);
      assert.doesNotMatch(s.src, /\d+x\d+/, 'filtry reklam blokují názvy s rozměry');
      const b = fs.readFileSync(path.join(ROOT, s.src));
      assert.equal(b.toString('latin1', 0, 4) + b.toString('latin1', 8, 12), 'RIFFWEBP');
      assert.equal(b.toString('latin1', 12, 16), 'VP8 ');
      assert.deepEqual([b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff], [s.w * 2, s.h * 2]);
      assert.ok(b.length < 60000, `${s.src} má ${b.length} B`);
    }
  }
});

test('Banner: index.html má skrytý pruh, skript před app.js a obrázky nejdou do APK', () => {
  const h = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.match(h, /<div class="adbar" id="adbar" hidden>/);
  assert.ok(h.indexOf('js/banner.js') > 0 && h.indexOf('js/banner.js') < h.indexOf('js/app.js'));
  assert.match(h, /rel="sponsored noopener"/);
  const g = fs.readFileSync(path.join(ROOT, 'android/build.gradle'), 'utf8');
  assert.equal(g.split("'img/promo/**'").length - 1, 2);
});
