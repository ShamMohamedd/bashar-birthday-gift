/* =====================================================
   EDIT YOUR WEBSITE HERE. Change only text inside "quotes".
   ===================================================== */
const C = {
  birthday: "2026-12-28T00:00:00",   // YEAR-MONTH-DAY T HOUR:MIN:SEC
  welcomeTitle: "Hey Birthday Boy!",
  welcomeSub: "Someone has been planning something special for you...",
  childSub: "Look at this little boy... He had no idea he'd become someone's favorite person one day.",
  finalTitle: "Happy Birthday to My Favorite Human",
  finalMsg: "Here's to another year of you, another year of us, and a million more memories to make.",
  finalLine: "Today, tomorrow, and always... I'm so lucky to have you.",
  finalPhoto: "images/final.jpg",

  // [photo file, caption]
  memories: [["images/memory1.jpg","Where it all began"],["images/memory2.jpg","Our first anniversary, and my favorite place: next to you"],["images/memory3.jpg","Our morning trainings: my favorite reason to wake up"],["images/memory4.jpg","Your first birthday with me, the first of many"],["images/memory5.jpg","My favorite video call: far from the camera flash, close to my heart"],["images/memory6.jpg","My birthday with my handsome man, the best gift at the table"],["images/memory7.jpg","You, breakfast, and surprise flowers: my kind of perfect morning"],["images/memory8.jpg","Golden light, your face next to mine: a day I would live again"],["images/memory9.jpg","The moon was out, but look at how you looked at me. Never stop."],["images/memory10.jpg","My first birthday with you: the Nile, the city lights, and my favorite person"],["images/memory11.jpg","Just a random photo, except nothing with you ever feels random"],["images/memory12.jpg","IKEA dates, until the day we make our own home together"],["images/memory13.jpg","Argentina forever, and you and me even longer"],["images/memory14.jpg","Match days: cheering for Egypt, and always on your team"],["images/memory15.jpg","Welcome to our picnic"],["images/memory16.jpg","Me in your jacket, always. Hehehe, you are never getting it back"],["images/memory17.jpg","El 3eed w el 3edeya w kaman coffee with a special touch"],["images/memory18.jpg","Our first cinema: I forgot the movie, but I remember you"]],
  childhood: [["images/child2.jpg","Those cheeks!"]],

  letter: `Happy Birthday, my Bashar!

Look who's getting older. Don't worry, you'll always be my baby, no matter how old you get.

I honestly feel so lucky to have you in my life. You're my favorite person to laugh with, to annoy, to talk to about absolutely nothing, and to share all the little moments that somehow become my favorite memories.

I love your smile, your laugh, your silly side, and all the little things that make you YOU. Even when you're being a little annoying (which, let's be honest, happens quite often), you're still my favorite human, and I wouldn't trade you for anyone.

I hope this new year brings you happiness, success, and every beautiful thing your heart wishes for. I hope you reach everything you've been dreaming of, feel proud of yourself, and never forget how amazing you are. You deserve the whole world, baby, and I hope life is always kind to you.

And selfishly, I hope I get to be beside you through all of it: celebrating your wins, holding your hand on hard days, making you laugh, and annoying you for many, many years.

Here's to more adventures, endless laughs, little dates, sweet moments, playful teasing, and a million more birthdays together.

Now go enjoy your day, birthday boy. Today you're the king, I'm your personal sponsor, and your only job is to look handsome and be happy. Everything else is on me.

I love you so much, Bashar, more than this little letter could ever explain. If I could make one wish on your candles, it would be to keep choosing you, and being chosen by you, every year.

Happy Birthday, my love. I'm so happy it's you. Always you.

Your favorite girl
(and your forever headache)`,

  // [icon, rule]
  rules: [["gift","Everything is on me today!"],["wallet","No paying for anything. That's my job today."],["spark","Your only job is to enjoy every moment."],["clock","Be ready by 4:00 PM. No excuses!"],["crown","You're the birthday king today."],["smile","Your only responsibility is to smile."]],

  // [icon, time, title, description]
  plan: [["clock","4:00 PM","Be Ready!","Your adventure starts here."],["smile","4:30 PM","Fun Together","Just you, me, and a lot of laughing."],["spark","6:00 PM","Activity Time","Spin below and see what we do."],["dinner","7:30 PM","We Eat Together","Good food and better company."],["gift","Later","One Last Surprise","The best part is still a secret..."]],

  activities: ["Cook something together","Play a game, loser makes tea","Recreate one of our old photos","Take a walk and pick a song each","Movie night with snacks","Dance to one silly song","Draw each other in two minutes"],

  // [coupon title, small print]
  coupons: [["You choose the movie","No complaints from me."],["Win one argument","Use it wisely."],["A day of compliments","Unlimited, on request."],["One favourite meal","You name it, we make it happen."],["A date you plan","I just show up and smile."],["One secret wish","Tell me, and I will try."]],

  // [front of card, back of card]
  cards: [["Your smile","It can fix my whole day."],["Your laugh","I'd tell bad jokes forever to hear it."],["Making me laugh","Even when I'm trying to be mad."],["Your personality","There is nobody like you."],["Little habits","I notice them all, and I adore them."],["The way you care","Quietly, and completely."],["Your kindness","It makes me proud to be yours."],["Your voice","My favorite sound."],["Your patience","Even when I'm dramatic."],["Your dreams","I love watching you chase them."],["Your eyes","I still get lost in them."],["Simply being YOU","That's more than enough."]],

  // [envelope label, message]
  openWhen: [["Open when you miss me","Close your eyes. I'm thinking of you too, probably right now."],["Open when you need a smile","Remember that someone thinks you're adorable even when you're grumpy."],["Open when you want to feel loved","You are loved for who you are, not for what you do. Always."]],

  // [question, answer choices]
  quiz: [["Who is more dramatic?",["Me","You","Both, honestly"]],["Who gets jealous more?",["Me","You","Nobody admits it"]],["Who says \"I love you\" more?",["Me","You","It's a tie"]],["Who is always right?",["Me","You","The birthday boy (today only)"]],["Who fell in love first?",["Me","You","At the same time"]]],
  quizResult: "No wrong answers here. The real result: we're a perfect match.",

  reasons: ["You make ordinary days special.","You listen to me.","You make me feel safe.","Your smile is contagious.","You remember little things.","You're my best friend.","You believe in me.","You put up with my moods.","You give the best hugs.","You're kind when no one is watching.","You make me laugh until it hurts.","I can be myself with you.","You work so hard.","You always check on me.","Your silly faces.","The way you say my name.","You make me want to be better.","Silence with you is comfortable.","You're my favorite hello.","You're you."]
};

/* ===== The code below makes it all work ===== */
const ICONS = {
  gift: "M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C9 2 5 5 8 7M12 7c3-5 7-2 4 0",
  wallet: "M3 6h16v3h2v11H3zM16 14h2",
  spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  clock: "M12 3a9 9 0 1 0 .1 0M12 7v5l4 2",
  crown: "M4 18L3 7l5 4 4-7 4 7 5-4-1 11z",
  smile: "M12 3a9 9 0 1 0 .1 0M8 14q4 4 8 0M9 9v1M15 9v1",
  heart: "M12 20C-3 10 6 0 12 8c6-8 15 2 0 12z",
  dinner: "M7 3v18M4 3v5q3 4 6 0V3M17 21V3q-4 3-3 11h3",
  cake: "M4 21V11h16v10zM4 15q4 3 8 0t8 0M12 11V7M12 3v1",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3"
};
// Coloured stickers (drawn here, so they look the same on every phone)
const P = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const STICKERS = {
  crown: P("M8 48L5 16l16 14L32 8l11 22 16-14-3 32z", "#d3a94f") + P("M8 50h48v8H8z", "#8e2a47"),
  heart: P("M32 56C-8 30 14 0 32 20c18-20 40 10 0 36z", "#c2405f"),
  gift: P("M10 28h44v28H10zM7 18h50v11H7z", "#e8a9b4") + P("M28 18h8v38h-8zM32 18C18 0 8 18 32 18c24 0 14-18 0 0z", "#8e2a47"),
  balloon: P("M32 4C4 4 10 44 32 46 54 44 60 4 32 4z", "#c2405f") + P("M28 52l4-7 4 7zM31 52h2v10h-2z", "#b08d4f"),
  kiss: P("M4 32q14-20 28-8 14-12 28 8-28 6-56 0z", "#a3173c") + P("M4 32q28 8 56 0-28 34-56 0z", "#c2405f")
};
const sticker = (name, cls) => {
  const e = el("span", "stk " + (cls || ""));
  e.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${STICKERS[name]}</svg>`;
  return e;
};
// A rubber stamp that pops up for a moment
function stamp(text) {
  const e = el("div", "stamp", text);
  document.body.append(e);
  setTimeout(() => e.remove && e.remove(), 1800);
}
const icon = name => {
  if (STICKERS[name]) return sticker(name);
  const s = document.createElement("span"); s.className = "icon";
  s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name] || ICONS.heart}"/></svg>`;
  return s;
};
const $ = id => document.getElementById(id);
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}
// Shows the photo, or a labelled placeholder until you add it
function photo(src, alt) {
  const img = el("img", "photo");
  img.alt = alt; img.loading = "lazy";
  img.onerror = () => img.replaceWith(el("span", "missing", "Add your photo: " + src));
  img.src = src;
  return img;
}
document.querySelectorAll("[data-t]").forEach(e => e.textContent = C[e.dataset.t]);

// Gallery and enlarged view
const box = el("dialog"); document.body.append(box);
box.onclick = () => box.close();
C.memories.forEach(([src, cap]) => {
  const b = el("button", "card");
  b.append(photo(src, cap), el("span", "", cap));
  b.onclick = () => {
    const close = el("button", "btn", "Close");
    box.replaceChildren(photo(src, cap), el("p", "", cap), close);
    box.showModal();
  };
  $("gallery").append(b);
});
C.childhood.forEach(([src, cap]) => {
  const f = el("figure"), d = el("div");
  d.append(photo(src, cap)); f.append(d, el("figcaption", "", cap)); $("kids").append(f);
});
$("finalPhoto").append(photo(C.finalPhoto, "Us"));

// Letter with typing effect
let typing = false;
$("env").onclick = () => {
  if (typing) return;
  typing = true;
  $("env").classList.add("open"); $("env").setAttribute("aria-expanded", "true");
  setTimeout(() => {
    $("paper").hidden = false;
    let i = 0;
    const t = setInterval(() => {
      $("paper").textContent = C.letter.slice(0, ++i);
      if (i >= C.letter.length) { clearInterval(t); $("paper").append(sticker("kiss", "kiss")); }
    }, 18);
    $("paper").onclick = () => { i = C.letter.length; }; // tap to skip
  }, 800);
};

C.rules.forEach(([name, text]) => { const li = el("li", "", text); li.prepend(icon(name)); $("ruleList").append(li); });
C.plan.forEach(([name, time, title, desc]) => {
  const li = el("li"); li.prepend(icon(name));
  li.append(el("b", "", time), el("h3", "", title), el("p", "", desc)); $("timeline").append(li);
});
C.cards.forEach(([front, back]) => {
  const b = el("button", "flip"), d = el("div"), a = el("span", "", front), z = el("span", "", back);
  d.append(a, z); b.append(d); $("flips").append(b);
  const set = on => { b.classList.toggle("turned", on); b.setAttribute("aria-label", on ? back : front); };
  set(false); b.onclick = () => set(!b.classList.contains("turned"));
});
C.openWhen.forEach(([label, msg]) => {
  const wrap = el("div"), b = el("button", "envelope"), p = el("p", "", msg);
  b.append(el("span", "flap"), el("span", "seal"), el("b", "", label));
  p.hidden = true; b.setAttribute("aria-expanded", "false");
  b.onclick = () => { const on = b.classList.toggle("open"); p.hidden = !on; b.setAttribute("aria-expanded", on); };
  wrap.append(b, p); $("whens").append(wrap);
});

// Quiz
let q = 0, picks = [];
function showQuiz() {
  const panel = $("quiz"); panel.replaceChildren();
  if (q < C.quiz.length) {
    const [question, options] = C.quiz[q];
    panel.append(el("small", "", `Question ${q + 1} of ${C.quiz.length}`), el("h3", "", question));
    options.forEach(o => { const b = el("button", "", o); b.onclick = () => { picks.push(o); q++; showQuiz(); }; panel.append(b); });
  } else {
    panel.append(el("h3", "", C.quizResult));
    C.quiz.forEach(([question], i) => panel.append(el("p", "", `${question} ${picks[i]}`)));
    const again = el("button", "", "Play again");
    again.onclick = () => { q = 0; picks = []; showQuiz(); };
    panel.append(again); burst();
  }
}

// Random reason (never the same twice in a row)
let last = -1;
$("random").onclick = () => {
  let n;
  do { n = Math.floor(Math.random() * C.reasons.length); } while (n === last && C.reasons.length > 1);
  last = n; $("reason").textContent = C.reasons[n];
};

// Countdown
function tick() {
  const left = new Date(C.birthday) - Date.now();
  const t = $("timer");
  if (left <= 0) { t.textContent = "IT'S YOUR DAYYYYY!"; return; }
  const s = Math.floor(left / 1000);
  t.replaceChildren(...[[Math.floor(s / 86400), "days"], [Math.floor(s / 3600) % 24, "hours"], [Math.floor(s / 60) % 60, "minutes"], [s % 60, "seconds"]].map(([n, label]) => {
    const d = el("div", "", String(n)); d.append(el("small", "", label)); return d;
  }));
}

// Music: starts only after a tap
const song = $("song"), mb = $("music");
function playMusic() { song.play().catch(() => mb.textContent = "Tap to play music"); }
song.onplay = () => { mb.textContent = "Pause music"; mb.setAttribute("aria-pressed", "true"); };
song.onpause = () => { mb.textContent = "Play music"; mb.setAttribute("aria-pressed", "false"); };
song.onerror = () => { mb.hidden = true; };
mb.onclick = () => song.paused ? playMusic() : song.pause();

$("open").onclick = () => {
  document.body.classList.remove("locked");
  playMusic(); burst();
  $("memories").scrollIntoView({ behavior: "smooth" });
};

// Navigation dots and progress bar
const sections = [...document.querySelectorAll("section")];
sections.forEach(s => {
  const a = el("a"); a.href = "#" + s.id; a.title = s.dataset.name;
  a.setAttribute("aria-label", s.dataset.name); $("dots").append(a);
});
let finalSeen = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  let current = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight / 2) current = i; });
  [...$("dots").children].forEach((a, i) => a.classList.toggle("on", i === current));
  if (current === sections.length - 1 && !finalSeen) { finalSeen = true; $("final").classList.add("seen"); burst(); }
}
addEventListener("scroll", onScroll, { passive: true });

// Floating hearts, gold dust and confetti
const cv = $("fx"), ctx = cv.getContext("2d");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const colors = ["#b08d4f", "#e8a9b4", "#8e2a47", "#fbf5ea"];
let bits = [];
function resize() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", resize); resize();
function add(confetti) {
  bits.push({ x: Math.random() * cv.width, y: confetti ? -Math.random() * cv.height / 2 : cv.height + 20,
    v: confetti ? 2 + Math.random() * 3 : -(.3 + Math.random() * .6), s: 3 + Math.random() * 7,
    c: colors[Math.floor(Math.random() * colors.length)], confetti, heart: !confetti && Math.random() < .3 });
}
function burst() { if (!calm) for (let i = 0; i < 120; i++) add(true); }
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  if (bits.filter(b => !b.confetti).length < 22 && Math.random() < .05) add(false);
  bits = bits.filter(b => b.y > -cv.height && b.y < cv.height + 30);
  bits.forEach(b => {
    b.y += b.v; b.x += Math.sin(b.y / 40) * .6;
    ctx.fillStyle = b.c; ctx.globalAlpha = b.confetti ? 1 : .55;
    if (b.confetti) ctx.fillRect(b.x, b.y, b.s, b.s / 2);
    else if (b.heart) { ctx.save(); ctx.translate(b.x, b.y); ctx.scale(b.s / 12, b.s / 12); ctx.fill(new Path2D(ICONS.heart)); ctx.restore(); }
    else { ctx.beginPath(); ctx.arc(b.x, b.y, b.s / 4, 0, 7); ctx.fill(); }
  });
  requestAnimationFrame(draw);
}
$("party").onclick = burst;

// Runaway button: the "I'll pay" button never lets him catch it
let tries = 0;
const teases = ["Nice try.", "Not today, birthday boy.", "Your wallet is on holiday.", "You're persistent. Still no."];
function dodge() {
  $("pay").style.transform = `translate(${Math.random() * 160 - 80}px, ${Math.random() * 120 - 40}px)`;
  $("tease").textContent = teases[tries++ % teases.length];
}
$("pay").onpointerenter = $("pay").onclick = dodge;
$("agree").onclick = () => { $("tease").textContent = "Good answer. It's official."; $("pay").hidden = true; burst(); stamp("Birthday King"); };

// Birthday cake: tap each flame to blow it out
let lit = 5;
for (let i = 0; i < 5; i++) {
  const c = el("button", "candle"); c.setAttribute("aria-label", "Blow out candle " + (i + 1));
  c.onclick = () => {
    if (c.classList.contains("out")) return;
    c.classList.add("out");
    if (--lit === 0) { $("wish").textContent = "Wish made. Now it has to come true."; burst(); stamp("Wish sent"); }
  };
  $("candles").append(c);
}
$("relight").onclick = () => { lit = 5; [...$("candles").children].forEach(c => c.classList.remove("out")); $("wish").textContent = "Make a wish, then tap every flame."; };

// Activity spinner: flicks through the list, then stops
$("spin").onclick = () => {
  $("spin").disabled = true;
  let n = 0, i = Math.floor(Math.random() * C.activities.length);
  const step = () => {
    $("activity").textContent = C.activities[++i % C.activities.length];
    if (++n < 18) setTimeout(step, 50 + n * 12);
    else { $("spin").disabled = false; burst(); }
  };
  step();
};

// Gift coupons: tap once to claim
C.coupons.forEach(([title, small]) => {
  const b = el("button", "coupon"), status = el("em", "", "Tap to claim");
  b.append(el("strong", "", title), el("small", "", small), status);
  b.onclick = () => {
    if (b.classList.contains("used")) return;
    b.classList.add("used"); status.textContent = "Claimed. Screenshot this and send it to me."; burst(); stamp("Approved by your headache");
  };
  $("coupons").append(b);
});

$("welcome").prepend(sticker("crown", "big"));
["balloon", "heart", "gift", "heart"].forEach((n, i) => $("final").append(sticker(n, "float f" + i)));

showQuiz(); tick(); setInterval(tick, 1000); onScroll(); if (!calm) draw();
