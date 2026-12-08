const $ = (selector) => document.querySelector(selector);
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- Aura Progress & Celebration ---------- */
const completedChapters = new Set();
const auraLevels = [
  'Newcomer',
  'Defender',
  'Kind soul',
  'Balanced',
  'Scam buster',
  'Fortress',
  'AURA MASTER'
];

function awardChapter(chapterId) {
  if (completedChapters.has(chapterId)) return;
  completedChapters.add(chapterId);

  const count = completedChapters.size;
  const hud = $('#hud');
  hud.style.setProperty('--p', `${(count / 6) * 360}deg`);
  $('#hn').textContent = `${count}/6`;
  $('#hl').textContent = auraLevels[count];

  // Retrigger the bump animation
  hud.classList.remove('bump');
  void hud.offsetWidth;
  hud.classList.add('bump');

  if (count === 6) {
    launchConfetti();
  }
}

function launchConfetti() {
  if (prefersReducedMotion) return;

  const canvas = $('#cf');
  const ctx = canvas.getContext('2d');
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  const colors = ['#ff5d73', '#c6ff3d', '#4d7cff', '#5b2bff', '#00a884'];
  const particles = Array.from({ length: 150 }, () => ({
    x: innerWidth / 2,
    y: innerHeight * 0.6,
    vx: (Math.random() - 0.5) * 18,
    vy: -Math.random() * 17 - 4,
    size: Math.random() * 8 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 6
  }));

  let frameCount = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.vy += 0.35;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += 0.2;

      ctx.fillStyle = p.color;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }

    if (++frameCount < 160) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  draw();
}

/* ---------- Chapter Data ---------- */
const chapters = [
  {
    id: 'safe',
    num: '01',
    tag: 'Staying Safe Online',
    title: 'My Digital Rules',
    subtitle: 'Rules are not limits. They are a seatbelt for your digital life.',
    colorVar: '--a',
    tips: [
      ['Keep it private', 'Set accounts to private and share personal details such as school, address and phone number only with people you trust.'],
      ['Ask first', 'Check before sharing photos or tags of friends, and expect the same respect from them.'],
      ['Tell someone', 'If anything online feels strange, scary or secret, tell a trusted adult. You will never be in trouble for asking for help.']
    ]
  },
  {
    id: 'kind',
    num: '02',
    tag: 'Be Kind Online',
    title: 'Stop Cyberbullying',
    subtitle: 'Behind every profile is a real person with real feelings.',
    colorVar: '--a2',
    widget: 'kind',
    tips: [
      ['Pause before you post', 'Wait ten minutes before sending anything written in anger. You can’t unsend a screenshot.'],
      ['Be an upstander', 'Don’t laugh, share or pile on. Report it, support the target privately and tell an adult.'],
      ['Save the proof', 'If you are targeted, screenshot messages, block the account and report it. Then talk to someone you trust.']
    ]
  },
  {
    id: 'screen',
    num: '03',
    tag: 'Balance Your Screen Time',
    title: 'Healthy Habits',
    subtitle: 'Screens are tools. You decide how much of your life they get.',
    colorVar: '--a3',
    widget: 'screen',
    tips: [
      ['The 20-20-20 rule', 'Every 20 minutes, look at something 20 feet away for 20 seconds to rest your eyes.'],
      ['Wind down', 'Put screens away an hour before sleep. Blue light and endless scrolling keep your brain switched on.'],
      ['Notice the why', 'Ask yourself: am I choosing this, or just scrolling out of habit?']
    ]
  },
  {
    id: 'click',
    num: '04',
    tag: 'Think Before You Click',
    title: 'Spotting Fake News and Scams',
    subtitle: 'If it makes you panic, cheer or rage instantly, slow down.',
    colorVar: '--a',
    widget: 'click',
    tips: [
      ['Check the source', 'Who published this? Look for an author, a date and a real website, not a lookalike address.'],
      ['Spot the pressure', 'Urgent deadlines, free prizes and scary threats are the tricks scammers use to rush you.'],
      ['Cross-check', 'See if two or three trusted outlets report the same thing before you believe or share it.']
    ]
  },
  {
    id: 'pass',
    num: '05',
    tag: 'Strong Passwords, Strong Defense',
    title: 'Protecting Your Accounts',
    subtitle: 'Your password is the front door lock of your digital home.',
    colorVar: '--a2',
    widget: 'pass',
    tips: [
      ['Go long', 'A passphrase of four random words beats a short, tricky password every time.'],
      ['Never repeat', 'One password per account, so a single leak can’t open every door.'],
      ['Add a second lock', 'Turn on two-step verification wherever it is offered.']
    ]
  },
  {
    id: 'detox',
    num: '06',
    tag: 'Digital Detox',
    title: 'Taking a Break for Your Mind',
    subtitle: 'Rest is not wasted time. It is how your mind recharges.',
    colorVar: '--a3',
    widget: 'detox',
    tips: [
      ['Start small', 'Try one screen-free meal or a phone-free first hour in the morning.'],
      ['Fill the gap', 'Plan something you enjoy: a walk, music, sketching, sport or calling a friend.'],
      ['Notice the change', 'After your break, check your mood and focus. What felt different?']
    ]
  }
];

/* ---------- Hero Title, Marquee & Navigation ---------- */
const heroWords = [
  { text: 'Live', gradient: false },
  { text: 'online.', gradient: false },
  { text: 'Stay', gradient: false },
  { text: 'yourself.', gradient: true }
];

heroWords.forEach(({ text, gradient }, index) => {
  const wrapper = createEl('span', gradient ? 'w g' : 'w');
  const inner = createEl('i', null, text);
  inner.style.setProperty('--i', index);
  wrapper.append(inner);
  $('#h1').append(wrapper, ' ');
});

const marqueeItems = ['Stay safe', 'Be kind', 'Balance', 'Think first', 'Strong passwords', 'Digital detox'];
const marqueeTrack = [...marqueeItems, ...marqueeItems].map((item) => createEl('span', null, `${item} ✦`));
$('#mq').append(...marqueeTrack);

const nav = $('#nav');
const navLinks = createEl('div');
navLinks.id = 'links';
nav.append(navLinks);

chapters.forEach((chapter) => {
  const link = createEl('a', null, `${chapter.num} ${chapter.title.split(' ')[0]}`);
  link.href = `#${chapter.id}`;
  link.dataset.go = '';
  navLinks.append(link);
});

const themeButton = createEl('button', null, '◐ Theme');
themeButton.id = 'themeBtn';
themeButton.type = 'button';
nav.append(themeButton);

/* ---------- Interactive Chapter Widgets ---------- */
const widgets = {
  kind(panel) {
    panel.append(createEl('h4', null, 'Kindness filter: rewrite it before you send it'));

    const replacements = {
      'stupid': 'not my favourite idea',
      'dumb': 'confusing',
      'idiot': 'person I disagree with',
      'hate': 'don’t enjoy',
      'ugly': 'not my style',
      'loser': 'someone having a rough day',
      'shut up': 'please give me a minute',
      'annoying': 'a bit much for me right now',
      'worst': 'not the best'
    };

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Type a harsh message, like: you are so stupid and annoying';
    input.autocomplete = 'off';

    const output = createEl('div', 'msg', 'Your kinder version appears here.');
    const feedback = createEl('div', 'fb');
    feedback.hidden = true;

    input.oninput = () => {
      let rewritten = input.value;
      const spottedWords = [];

      for (const word of Object.keys(replacements)) {
        const pattern = new RegExp(`\\b${word}\\b`, 'gi');
        if (pattern.test(rewritten)) {
          spottedWords.push(word);
          rewritten = rewritten.replace(pattern, replacements[word]);
        }
      }

      output.textContent = input.value ? rewritten : 'Your kinder version appears here.';
      feedback.hidden = !input.value;
      feedback.className = `fb ${spottedWords.length ? 'no' : 'ok'}`;
      feedback.textContent = spottedWords.length
        ? `Hurtful words spotted: ${spottedWords.join(', ')}. Try describing how you feel instead of attacking the person.`
        : 'This sounds respectful. Ask yourself: would I say it face to face?';

      if (spottedWords.length) {
        awardChapter('kind');
      }
    };

    panel.append(input, output, feedback);
  },

  screen(panel) {
    panel.append(createEl('h4', null, 'How much of your year is on screens?'));

    const label = createEl('label', null, 'Recreation hours per day: ');
    const hoursDisplay = createEl('b', null, '3');
    label.append(hoursDisplay);

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = 0;
    slider.max = 12;
    slider.step = 0.5;
    slider.value = 3;

    const bigNumber = createEl('div', 'big', '0');
    const caption = createEl('div', null, 'full waking days each year');
    const feedback = createEl('div', 'fb');

    let currentDisplayed = 0;
    function animateCount(target) {
      const startValue = currentDisplayed;
      const startTime = performance.now();

      function step(now) {
        const progress = Math.min(1, (now - startTime) / 500);
        const eased = 1 - Math.pow(1 - progress, 3);
        currentDisplayed = startValue + (target - startValue) * eased;
        bigNumber.textContent = Math.round(currentDisplayed);
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      step(startTime);
    }

    function update() {
      const hours = Number(slider.value);
      hoursDisplay.textContent = hours;
      animateCount(Math.round((hours * 365) / 16));

      if (hours <= 2) {
        feedback.textContent = 'Great balance. Keep guarding sleep, movement and time with friends.';
      } else if (hours <= 5) {
        feedback.textContent = 'Pretty typical. Try one screen-free meal and no phone for the hour before bed.';
      } else {
        feedback.textContent = 'That’s a big chunk of life. Pick one habit to trim: turn off notifications or add a daily outdoor break.';
      }
    }

    slider.oninput = () => {
      update();
      awardChapter('screen');
    };

    update();
    panel.append(label, slider, bigNumber, caption, feedback);
  },

  click(panel) {
    const questions = [
      {
        message: 'URGENT: Your account will be deleted in 24 hours! Verify at bank-secure-login.xyz and enter your PIN.',
        isScam: true,
        explanation: 'Urgency, a strange link and a request for your PIN are classic phishing signs.'
      },
      {
        message: 'Hi, it’s the school office. Photo day is Friday. Details are in the official school app. No reply needed.',
        isScam: false,
        explanation: 'No link, no private data requested, and it points to a known official channel.'
      },
      {
        message: 'You WON a free phone! Pay $2 shipping and share with 10 friends before midnight!',
        isScam: true,
        explanation: 'Surprise prizes that ask for money or sharing are scams. You can’t win a contest you never entered.'
      },
      {
        message: 'BREAKING: Chocolate cures every disease, scientists say! Share before they delete this!',
        isScam: true,
        explanation: 'Huge claim, no source, pressure to share. Check trusted news and the original research.'
      }
    ];

    let currentIndex = 0;
    let score = 0;

    function renderQuestion() {
      panel.replaceChildren(createEl('h4', null, 'Scam or safe?'));

      if (currentIndex >= questions.length) {
        awardChapter('click');
        const summary = score === questions.length
          ? 'Scam spotter champion!'
          : 'Good try. Review the tips above and play again.';
        const playAgainBtn = createEl('button', 'btn alt', 'Play again');
        playAgainBtn.onclick = () => {
          currentIndex = 0;
          score = 0;
          renderQuestion();
        };

        panel.append(
          createEl('div', 'big', `${score}/${questions.length}`),
          createEl('p', null, summary),
          playAgainBtn
        );
        return;
      }

      const current = questions[currentIndex];
      panel.append(
        createEl('small', null, `Message ${currentIndex + 1} of ${questions.length}`),
        createEl('div', 'msg', current.message)
      );

      const buttonRow = createEl('div', 'row');
      const feedback = createEl('div');

      [
        { label: 'Scam', value: true },
        { label: 'Safe', value: false }
      ].forEach(({ label, value }) => {
        const btn = createEl('button', 'btn alt', label);
        btn.onclick = () => {
          buttonRow.querySelectorAll('button').forEach((b) => {
            b.disabled = true;
          });

          const isCorrect = value === current.isScam;
          if (isCorrect) score++;

          feedback.className = `fb ${isCorrect ? 'ok' : 'no'}`;
          feedback.textContent = `${isCorrect ? 'Correct. ' : 'Not quite. '}${current.explanation}`;

          const nextBtn = createEl('button', 'btn sm', 'Next');
          nextBtn.style.marginTop = '12px';
          nextBtn.onclick = () => {
            currentIndex++;
            renderQuestion();
          };

          feedback.append(createEl('br'), nextBtn);
        };
        buttonRow.append(btn);
      });

      panel.append(buttonRow, feedback);
    }

    renderQuestion();
  },

  pass(panel) {
    panel.append(createEl('h4', null, 'Test a practice password'));

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Type something (not a real password)';
    input.autocomplete = 'off';
    input.spellcheck = false;

    const bar = createEl('div', 'bar');
    const fill = document.createElement('i');
    bar.append(fill);

    const feedback = createEl('div', 'fb', 'Start typing to see your score.');

    input.oninput = () => {
      const val = input.value;
      let charsetSize = 0;
      if (/[a-z]/.test(val)) charsetSize += 26;
      if (/[A-Z]/.test(val)) charsetSize += 26;
      if (/\d/.test(val)) charsetSize += 10;
      if (/[^A-Za-z0-9]/.test(val)) charsetSize += 32;

      let entropyBits = val.length * Math.log2(charsetSize || 1);
      if (/^(password|123456|qwerty|letmein|admin)/i.test(val) || /(.)\1\1/.test(val)) {
        entropyBits *= 0.5;
      }

      const percent = Math.min(100, Math.round((entropyBits / 80) * 100));
      if (percent >= 65) {
        awardChapter('pass');
      }

      fill.style.width = `${percent}%`;
      fill.style.background = percent < 35 ? 'var(--a2)' : percent < 65 ? '#f0a500' : 'var(--a3)';

      const suggestions = [];
      if (val.length < 12) suggestions.push('use 12+ characters');
      if (!/[A-Z]/.test(val) || !/[a-z]/.test(val)) suggestions.push('mix upper and lower case');
      if (!/\d/.test(val)) suggestions.push('add a number');
      if (!/[^A-Za-z0-9]/.test(val)) suggestions.push('add a symbol');

      if (!val) {
        feedback.textContent = 'Start typing to see your score.';
        return;
      }

      const rating = percent < 35 ? 'Weak. ' : percent < 65 ? 'Okay. ' : percent < 90 ? 'Strong. ' : 'Excellent. ';
      const advice = suggestions.length ? `Try to: ${suggestions.join(', ')}.` : 'Great length and mix!';
      feedback.textContent = rating + advice;
    };

    panel.append(input, bar, feedback, createEl('h4', null, 'Or make a passphrase'));

    const phraseBox = createEl('div', 'msg', 'Press generate');
    const generateBtn = createEl('button', 'btn alt', 'Generate');
    const wordList = 'river maple tiger cloud pencil rocket garden planet violin ocean coffee jungle pepper castle meadow whistle thunder cookie lantern puzzle bridge dragon forest silver mango rabbit comet breeze anchor candle harbor pixel saddle velvet walnut yellow zephyr bubble copper donkey eagle fabric glacier hammock island jigsaw kettle'.split(' ');

    generateBtn.onclick = () => {
      awardChapter('pass');
      const randomValues = new Uint32Array(4);
      crypto.getRandomValues(randomValues);
      const words = [...randomValues].map((n) => wordList[n % wordList.length]).join('-');
      const suffix = (randomValues[0] % 90) + 10;
      phraseBox.textContent = `${words}-${suffix}`;
    };

    panel.append(phraseBox, generateBtn);
  },

  detox(panel) {
    panel.append(createEl('h4', null, 'One minute of calm'));

    const orb = createEl('div', 'orb', 'Ready');
    const breatheBtn = createEl('button', 'btn alt', 'Start breathing');
    let timer = null;
    let inhaling = false;

    breatheBtn.onclick = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
        orb.classList.remove('in');
        orb.textContent = 'Ready';
        breatheBtn.textContent = 'Start breathing';
        return;
      }

      breatheBtn.textContent = 'Stop';
      const tick = () => {
        inhaling = !inhaling;
        orb.classList.toggle('in', inhaling);
        orb.textContent = inhaling ? 'Breathe in' : 'Breathe out';
      };
      tick();
      timer = setInterval(tick, 4000);
    };

    const buttonRow = createEl('div');
    buttonRow.style.textAlign = 'center';
    buttonRow.append(breatheBtn);

    panel.append(orb, buttonRow, createEl('h4', null, 'My detox challenge'));

    const bar = createEl('div', 'bar');
    const fill = document.createElement('i');
    fill.style.background = 'var(--c)';
    bar.append(fill);
    panel.append(bar);

    const feedback = createEl('div', 'fb', 'Wonderful. Notice how you feel after a screen-free hour.');
    feedback.hidden = true;

    const tasks = [
      'Phone-free first hour after waking',
      'Screen-free meal today',
      '30 minute outdoor walk',
      'Mute non-essential notifications',
      'Charge my phone outside the bedroom'
    ];

    tasks.forEach((task) => {
      const label = createEl('label', 'ck');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.onchange = () => {
        const checkedCount = panel.querySelectorAll('input:checked').length;
        fill.style.width = `${(checkedCount / tasks.length) * 100}%`;
        feedback.hidden = checkedCount < tasks.length;
        if (checkedCount === tasks.length) {
          awardChapter('detox');
        }
      };

      label.append(checkbox, createEl('span', null, task));
      panel.append(label);
    });

    panel.append(feedback);
  }
};

/* ---------- Build Chapters ---------- */
const chaptersContainer = $('#chapters');

chapters.forEach((chapter) => {
  const section = createEl('section', 'ch');
  section.id = chapter.id;
  section.style.setProperty('--c', `var(${chapter.colorVar})`);

  const bigNum = createEl('div', 'num', chapter.num);
  bigNum.dataset.speed = '-0.18';

  const inner = createEl('div', 'inner');
  const tag = createEl('span', 'tag rv', chapter.tag);
  const heading = createEl('h2', 'rv', chapter.title);
  const subtitle = createEl('p', 'sub rv', chapter.subtitle);
  heading.style.setProperty('--d', '80ms');
  subtitle.style.setProperty('--d', '160ms');

  const tipsGrid = createEl('div', 'tips');
  const flippedCards = new Set();

  chapter.tips.forEach(([frontTitle, backText], index) => {
    const card = createEl('div', 'fc rv');
    card.tabIndex = 0;
    card.style.setProperty('--d', `${index * 120}ms`);

    const cardInner = createEl('div', 'in');
    const front = createEl('div', 'f');
    const back = createEl('div', 'f bk');

    front.append(
      createEl('small', null, `Tip ${index + 1}`),
      createEl('h3', null, frontTitle),
      createEl('small', null, 'Tap or hover')
    );
    back.append(createEl('span', null, backText));

    cardInner.append(front, back);
    card.append(cardInner);

    card.onclick = () => {
      card.classList.toggle('flip');
      flippedCards.add(index);
      if (flippedCards.size === 3 && !chapter.widget) {
        awardChapter(chapter.id);
      }
    };

    tipsGrid.append(card);
  });

  inner.append(tag, heading, subtitle, tipsGrid);

  if (chapter.widget) {
    const panel = createEl('div', 'panel rv');
    widgets[chapter.widget](panel);
    inner.append(panel);
  }

  section.append(bigNum, inner);
  chaptersContainer.append(section);
});

/* ---------- Active Chapter Tracking ---------- */
const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      nav.querySelectorAll('a').forEach((link) => {
        const isActive = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('act', isActive);

        if (isActive && navLinks.scrollWidth > navLinks.clientWidth) {
          navLinks.scrollTo({
            left: link.offsetLeft - (navLinks.clientWidth - link.offsetWidth) / 2,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
          });
        }
      });
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);

document.querySelectorAll('.ch').forEach((section) => activeSectionObserver.observe(section));

/* ---------- Scroll Reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
);

document.querySelectorAll('.rv').forEach((node) => revealObserver.observe(node));

/* ---------- Lenis Smooth Scroll, Manifesto Reveal & Parallax ---------- */
const manifestoEl = $('#mf');
const highlightedWords = ['safe', 'kind', 'balanced'];
const manifestoWords = manifestoEl.textContent.split(' ').map((word) => {
  const clean = word.replace(/[^a-z]/gi, '').toLowerCase();
  const className = highlightedWords.includes(clean) ? 'wd hl' : 'wd';
  return createEl('span', className, `${word} `);
});
manifestoEl.replaceChildren(...manifestoWords);

const parallaxEls = [...document.querySelectorAll('[data-speed]')];
let parallaxCenters = [];

function measureParallax() {
  parallaxEls.forEach((node) => {
    node.style.translate = '0 0';
  });
  parallaxCenters = parallaxEls.map((node) => {
    const rect = node.getBoundingClientRect();
    return rect.top + scrollY + rect.height / 2;
  });
}

const progressBar = $('#prog');

function updateOnScroll() {
  const y = scrollY;
  const vh = innerHeight;

  const mfRect = manifestoEl.getBoundingClientRect();
  const mfProgress = Math.min(1, Math.max(0, (vh * 0.85 - mfRect.top) / (mfRect.height + vh * 0.35)));
  const visibleCount = Math.round(mfProgress * manifestoWords.length);
  manifestoWords.forEach((word, index) => {
    word.classList.toggle('on', index < visibleCount);
  });

  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  progressBar.style.transform = `scaleX(${y / maxScroll})`;

  if (!prefersReducedMotion) {
    parallaxEls.forEach((node, index) => {
      const distance = parallaxCenters[index] - y - vh / 2;
      if (Math.abs(distance) < vh * 1.6) {
        const offset = (distance * parseFloat(node.dataset.speed)).toFixed(1);
        node.style.translate = `0 ${offset}px`;
      }
    });
  }
}

let lenis = null;
if (window.Lenis && !prefersReducedMotion) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', updateOnScroll);

  (function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  })(0);
} else {
  addEventListener('scroll', updateOnScroll, { passive: true });
}

addEventListener('load', () => {
  measureParallax();
  updateOnScroll();
});
addEventListener('resize', () => {
  measureParallax();
  updateOnScroll();
});

measureParallax();
updateOnScroll();

document.querySelectorAll('[data-go]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();

    if (lenis) {
      lenis.scrollTo(target, { offset: -10, duration: 1.6 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  });
});

/* ---------- Custom Cursor, Magnetic Buttons & Panel Glare ---------- */
const cursor = $('#cur');
let activeMagneticBtn = null;
let cursorSeen = false;
const hasFinePointer = matchMedia('(pointer: fine)').matches && !prefersReducedMotion;

if (hasFinePointer) {
  document.documentElement.classList.add('cc');
  document.addEventListener('pointerdown', () => cursor.classList.add('down'));
  document.addEventListener('pointerup', () => cursor.classList.remove('down'));
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('on'));
  document.documentElement.addEventListener('pointerenter', () => cursor.classList.add('on'));
}

document.addEventListener('pointermove', (event) => {
  if (!hasFinePointer) return;

  if (!cursorSeen) {
    cursorSeen = true;
    cursor.classList.add('on');
  }

  cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;

  const target = event.target;
  if (!target.closest) return;

  cursor.classList.toggle('big', !!target.closest('a, button, .fc, input[type="range"], label'));
  cursor.classList.toggle('txt', !!target.closest('input[type="text"]'));

  const btn = target.closest('.btn');
  if (activeMagneticBtn && activeMagneticBtn !== btn) {
    activeMagneticBtn.style.translate = '';
    activeMagneticBtn = null;
  }

  if (btn && !prefersReducedMotion) {
    const rect = btn.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) * 0.25;
    const dy = (event.clientY - rect.top - rect.height / 2) * 0.35;
    btn.style.translate = `${dx}px ${dy}px`;
    activeMagneticBtn = btn;
  }

  const panel = target.closest('.panel');
  if (panel) {
    const rect = panel.getBoundingClientRect();
    panel.style.setProperty('--gx', `${event.clientX - rect.left}px`);
    panel.style.setProperty('--gy', `${event.clientY - rect.top}px`);
  }
});

/* ---------- Hero Spotlight & Theme Toggle ---------- */
const hero = $('#top');
hero.addEventListener('pointermove', (event) => {
  const rect = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  hero.style.setProperty('--my', `${event.clientY - rect.top}px`);
});

themeButton.onclick = () => {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;

  const applyTheme = () => {
    root.dataset.theme = isDark ? 'light' : 'dark';
  };

  if (!document.startViewTransition || prefersReducedMotion) {
    applyTheme();
    return;
  }

  const rect = themeButton.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20;

  const transition = document.startViewTransition(applyTheme);
  transition.ready.then(() => {
    const timing = {
      duration: 1100,
      easing: 'cubic-bezier(0.65, 0, 0.2, 1)',
      fill: 'forwards'
    };

    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { ...timing, pseudoElement: '::view-transition-new(root)' }
    );
    root.animate(
      { transform: ['scale(1)', 'scale(0.93)'], filter: ['blur(0px) saturate(1)', 'blur(12px) saturate(1.8)'] },
      { ...timing, pseudoElement: '::view-transition-old(root)' }
    );
  });
};
