(() => {
  const T = {
    en: {
      title: 'Android testers', back: 'Back',
      introH: 'Become a tester of Tirana Bus for Android',
      intro: 'We are preparing the Tirana Bus app for Android (timetables, map and journey planner for public transport in Tirana) and are looking for testers. The test runs in a closed testing track on Google Play. The app is free and needs no account.',
      needH: 'What you need',
      need: ['An Android phone with Google Play installed.', 'A Google account (Gmail or another email linked to a Google account) that you are signed in with on Google Play.'],
      formH: 'Sign up',
      first: 'First name', last: 'Last name',
      email: 'Email linked to your Google Play account', emailHint: 'It must be the account you install apps with on Google Play, otherwise the test will not appear for you.',
      consent: 'I agree that my name and email are used only for the testing of this app (see below).',
      send: 'Send', sending: 'Sending…',
      ok: 'Thank you. I will add your email to the list of testers, usually within 1–2 days, and then send you the link to join the test.',
      bad: 'Please fill in all fields correctly and tick the consent.',
      err: 'Sending failed. Please try again later or write to tiranabus@besaweb.al.',
      rate: 'Too many attempts. Please try again later.',
      priv: 'Your name and email are used only to add you to the testing track, to send you the link and to reply to your feedback. They are deleted after the testing ends. Request deletion any time at tiranabus@besaweb.al. See the privacy policy.',
      howH: 'How the test works',
      how: ['After you sign up, we add your email to the testers and send you a link.', 'Open the link on your phone with your Google account, tap “Become a tester” and then the link to install from Google Play.', 'Install the app and please do not uninstall it for at least 14 days. Google counts the test only while enough testers keep it installed.', 'Open the app a few times during those 14 days and try the things below.'],
      tryH: 'What to try',
      try: ['Plan a trip from A to B (a stop, a place or an address).', 'Open a line and a stop on the map and check the departures.', 'Switch the language and the dark mode.', 'Use the app without internet (airplane mode).', 'Favourite routes (the star at a connection) and your own places Home, Work, School.'],
      fbH: 'Feedback',
      fb: 'Write anything that seems wrong (a bug, slow, unclear, missing) as feedback on the app page in Google Play, or with the button below. A screenshot, your phone model and Android version help.',
      fbLink: 'Write us feedback',
      note: 'Tirana Bus is an independent app by BesaWeb. It is not an official app of the Municipality of Tirana or of any transport operator. The app is being tested and may contain bugs.',
      subject: 'Android tester'
    },
    sq: {
      title: 'Testues Android', back: 'Kthehu',
      introH: 'Bëhuni testues i Tirana Bus për Android',
      intro: 'Po përgatisim aplikacionin Tirana Bus për Android (oraret, harta dhe planifikuesi i udhëtimit për transportin publik në Tiranë) dhe kërkojmë testues. Testi zhvillohet në një kanal testimi të mbyllur në Google Play. Aplikacioni është falas dhe nuk kërkon llogari.',
      needH: 'Çfarë ju duhet',
      need: ['Një telefon Android me Google Play të instaluar.', 'Një llogari Google (Gmail ose një email tjetër i lidhur me llogari Google) me të cilën jeni të identifikuar në Google Play.'],
      formH: 'Regjistrohuni',
      first: 'Emri', last: 'Mbiemri',
      email: 'Emaili i lidhur me llogarinë tuaj të Google Play', emailHint: 'Duhet të jetë llogaria me të cilën instaloni aplikacione në Google Play, përndryshe testi nuk do t\u2019ju shfaqet.',
      consent: 'Pranoj që emri dhe emaili im të përdoren vetëm për testimin e këtij aplikacioni (shih më poshtë).',
      send: 'Dërgo', sending: 'Po dërgohet…',
      ok: 'Faleminderit. Do ta shtoj emailin tuaj te testuesit, zakonisht brenda 1–2 ditëve, dhe pastaj do t\u2019ju dërgoj lidhjen për t\u2019u bashkuar me testin.',
      bad: 'Plotësoni saktë të gjitha fushat dhe shënoni pëlqimin.',
      err: 'Dërgimi dështoi. Provoni përsëri më vonë ose shkruani te tiranabus@besaweb.al.',
      rate: 'Shumë përpjekje. Provoni përsëri më vonë.',
      priv: 'Emri dhe emaili juaj përdoren vetëm për t\u2019ju shtuar në kanalin e testimit, për t\u2019ju dërguar lidhjen dhe për t\u2019iu përgjigjur komenteve tuaja. Fshihen pas përfundimit të testimit. Kërkoni fshirjen kurdo te tiranabus@besaweb.al. Shihni politikën e privatësisë.',
      howH: 'Si zhvillohet testi',
      how: ['Pasi të regjistroheni, shtojmë emailin tuaj te testuesit dhe ju dërgojmë një lidhje.', 'Hapeni lidhjen në telefon me llogarinë tuaj Google, prekni \u201CBëhu testues\u201D dhe pastaj lidhjen për instalim nga Google Play.', 'Instalojeni aplikacionin dhe mos e çinstaloni të paktën 14 ditë. Google e numëron testin vetëm kur mjaft testues e mbajnë të instaluar.', 'Hapeni aplikacionin disa herë gjatë këtyre 14 ditëve dhe provoni gjërat më poshtë.'],
      tryH: 'Çfarë të provoni',
      try: ['Planifikoni një udhëtim nga A në B (stacion, vend ose adresë).', 'Hapni një linjë dhe një stacion në hartë dhe shikoni nisjet.', 'Ndryshoni gjuhën dhe modalitetin e errët.', 'Përdoreni aplikacionin pa internet (modaliteti i aeroplanit).', 'Rrugët e preferuara (ylli te lidhja) dhe vendet tuaja Shtëpia, Puna, Shkolla.'],
      fbH: 'Komente',
      fb: 'Shkruani çdo gjë që duket e gabuar (gabim, ngadalë, e paqartë, mungon) si koment në faqen e aplikacionit në Google Play, ose me butonin më poshtë. Ndihmon një pamje ekrani, modeli i telefonit dhe versioni i Android.',
      fbLink: 'Na shkruani komente',
      note: 'Tirana Bus është një aplikacion i pavarur nga BesaWeb. Nuk është aplikacion zyrtar i Bashkisë së Tiranës apo i ndonjë operatori transporti. Aplikacioni është në testim dhe mund të ketë gabime.',
      subject: 'Android tester'
    }
  };
  let theme = null, saved = null;
  try { saved = localStorage.getItem('tirana-mhd-lang'); theme = localStorage.getItem('tirana-mhd-theme'); } catch (e) {}
  I18N.setLang(saved || I18N.detect(navigator.languages || [navigator.language]));
  document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
  let l = I18N.lang === 'sq' ? 'sq' : 'en';

  const $ = id => document.getElementById(id);
  const form = $('tf'), st = $('st'), send = $('send');
  const say = (msg, bad) => { st.textContent = msg || ''; st.className = 'status' + (msg ? (bad ? ' bad' : ' ok') : ''); };
  const fill = (id, arr) => { const ul = $(id); ul.textContent = ''; for (const s of arr) { const li = document.createElement('li'); li.textContent = s; ul.appendChild(li); } };

  function draw() {
    const d = T[l];
    document.documentElement.lang = l;
    document.title = d.title + ' – Tirana Bus';
    $('title').textContent = d.title;
    $('back').textContent = '← ' + d.back;
    for (const el of document.querySelectorAll('[data-k]')) el.textContent = d[el.dataset.k];
    const p = document.querySelector('[data-k="priv"]');
    const [txt, last] = [d.priv.replace(/[^.]*\.$/, ''), d.priv.match(/[^.]*\.$/)[0].trim()];
    p.textContent = txt + ' ';
    const a = document.createElement('a');
    a.href = 'privacy.html'; a.textContent = last;
    p.appendChild(a);
    fill('need', d.need); fill('how', d.how); fill('try', d.try);
    send.textContent = d.send;
    for (const b of $('langs').children) b.classList.toggle('on', b.dataset.l === l);
    say('');
  }

  $('langs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { l = b.dataset.l; draw(); } });
  $('back').addEventListener('click', e => { if (history.length > 1) { e.preventDefault(); history.back(); } });
  form.addEventListener('input', e => e.target.classList.remove('err'));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const d = T[l], f = form.elements;
    let bad = false;
    for (const el of [f.first, f.last, f.email]) {
      const ok = el.value.trim() && (el !== f.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.classList.toggle('err', !ok);
      if (!ok) bad = true;
    }
    if (!f.consent.checked) bad = true;
    if (bad) return say(d.bad, true);
    const name = (f.first.value.trim() + ' ' + f.last.value.trim()).slice(0, 100);
    const fd = new FormData();
    fd.append('name', name);
    fd.append('email', f.email.value.trim());
    fd.append('subject', T.en.subject + ': ' + name);
    fd.append('message', 'Android tester signup\nFirst name: ' + f.first.value.trim() + '\nLast name: ' + f.last.value.trim() + '\nGoogle Play email: ' + f.email.value.trim() + '\nConsent to processing for testing: yes\nPage language: ' + l);
    fd.append('website', f.website.value.trim());
    fd.append('lang', l);
    send.disabled = true;
    send.textContent = d.sending;
    say('');
    try {
      const r = await fetch(form.action, { method: 'POST', body: fd });
      let j = null;
      try { j = await r.json(); } catch (e2) {}
      if (j && j.ok) { form.reset(); say(d.ok); }
      else say(j && j.error === 'rate' ? d.rate : j && j.error === 'fields' ? d.bad : d.err, true);
    } catch (e2) {
      say(d.err, true);
    }
    send.disabled = false;
    send.textContent = d.send;
  });

  draw();
})();
