


const messages = [
`🎂🎉❤️ HAPPIEST BIRTHDAY YATREE! ❤️🎉🎂

🥹🫶🏻 Today is such a beautiful day because someone really special was born today!

I genuinely wish that your life becomes more beautiful than all your dreams. May your smile never fade 😊💕, may your heart always stay happy, and may every little wish hidden inside your heart come true. ✨🎀💝

You know what? Sometimes I wonder how one person can be so special without even trying. Your little talks, random questions, cute reactions, mood swings 😭😂, innocent drama 🤣 and those moments when you act like you are ALWAYS right! 😂🤌🏻

Seriously madam, sometimes give other people a chance too! 😭🤣❤️

But jokes apart, I genuinely hope you always stay the same beautiful person you are. Never stop smiling, never stop dreaming, and never stop believing in yourself. 🫶🏻🌷`,

`😂😭 And listen, birthday girl! Today you have full permission to show attitude, eat whatever you want 🍰🍫, take 500 pictures from 500 different angles 📸🤣, demand birthday gifts 🎁💅🏻, and behave like an actual queen! 👑😂

But remember, birthday doesn't mean you automatically win every argument! 😭🤌🏻🤣 Although I already know you won't agree with me! 😂❤️

🥹💗 I want to see you achieve everything you dream about. I want to see you successful, confident, independent, peaceful, and genuinely happy. 🏆✨

Never doubt your worth, never underestimate your abilities, and never let temporary problems take away your beautiful smile. ❤️‍🩹🫂

Sometimes I may tease you, irritate you, make silly jokes, or disturb you with my nonsense 😂😭, but behind all that craziness, there is genuine care and affection.

Your happiness matters, your dreams matter, and seeing you smile will always be something special to me. 🥹❤️🫶🏻`,

`🙏🏻🌸 May God always protect you from every negativity and evil eye 🧿❤️, bless you with good health, endless happiness, success, and beautiful opportunities. ✨💐

May every dream you have become reality 🌈, every difficult day turn into a beautiful memory 🥹, and every new beginning bring something wonderful into your life. 🎀💝

❤️🫂 Thank you for being a part of my life. Thank you for all the little moments, conversations, smiles, silly fights, laughter, and memories.

Some moments may look ordinary, but they become special simply because of the person we share them with. 🥹💌

🎂🎉 HAPPY BIRTHDAY ONCE AGAIN, YATREE! ❤️🥹🫶🏻

Keep smiling, keep shining, keep dreaming, and keep being your beautiful, crazy self! 🦋🌷🥰

And pleaseeeee stay a little less dramatic this year! 😭🤣😂❤️

Lots of happiness, hugs, blessings and endless smiles for you! 🫂💋💐🎀❤️✨`
];

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startSurprise() {
  showScreen('celebration');

  const music = document.getElementById('music');
  music.play().catch(() => {});

  launchConfetti();
}

function openLetter() {
  showScreen('letter');

  const message = document.getElementById('message');
  message.innerHTML = '';

  let part = 0;

  function typePart() {
    if (part >= messages.length) return;

    const paragraph = document.createElement('p');
    paragraph.style.marginBottom = '28px';
    message.appendChild(paragraph);

    let index = 0;
    const current = messages[part];

    const timer = setInterval(() => {
      paragraph.textContent += current[index];
      index++;

      if (index >= current.length) {
        clearInterval(timer);
        part++;
        setTimeout(typePart, 500);
      }
    }, 12);
  }

  typePart();
}

function finalSurprise() {
  showScreen('final');
  launchConfetti();

  for (let i = 0; i < 30; i++) {
    setTimeout(createHeart, i * 100);
  }
}

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = ['❤️', '💗', '💕', '💖', '🩷'][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 4) + 's';

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

function createPetal() {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.textContent = ['🌸', '🌹', '💮', '✨'][
    Math.floor(Math.random() * 4)
  ];

  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.animationDuration = (4 + Math.random() * 5) + 's';

  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 9000);
}

function launchConfetti() {
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      createHeart();
      createPetal();
    }, i * 40);
  }
}

function celebrate() {
  launchConfetti();
}

function toggleMusic() {
  const music = document.getElementById('music');
  const button = document.getElementById('musicButton');

  if (music.paused) {
    music.play().catch(() => {});
    button.textContent = '🔊 Music';
  } else {
    music.pause();
    button.textContent = '🔇 Music';
  }
}

// Background animations
setInterval(createHeart, 900);
setInterval(createPetal, 1300);

