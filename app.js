const root = document.documentElement
const themeToggle = document.querySelector('#theme-toggle')
const themeColor = document.querySelector('meta[name="theme-color"]')

function updateTheme(isDark) {
  root.dataset.theme = isDark ? 'dark' : 'light'
  themeToggle.setAttribute('aria-pressed', String(isDark))
  themeColor.content = isDark ? '#09090b' : '#ffffff'
}

updateTheme(root.dataset.theme === 'dark')
themeToggle.addEventListener('click', () => {
  updateTheme(root.dataset.theme !== 'dark')
  try {
    localStorage.setItem('nola-theme', root.dataset.theme)
  } catch {}
})

const highlights = {
  token: {
    title: '$NOLA token',
    copy: 'Launch details are pending. The contract address and trading link will appear here once announced.'
  },
  nola: {
    title: 'Meet Nola',
    image: 'nola',
    alt: 'Nola wearing her blue sunflower hat',
    copy: 'Granola, better known as Nola, is an Italian Greyhound and big sister to Sprout.'
  },
  sprout: {
    title: 'Baby Sprout',
    image: 'sprout',
    alt: 'Sprout in the Baby Sprout highlight photo',
    copy: 'Sprout is Nola’s little sister.'
  },
  knit: {
    title: 'The Fits',
    image: 'knit',
    alt: 'Italian Greyhound in a pink knit outfit',
    copy: 'A pink knit from the sisters’ wardrobe.'
  },
  sunny: {
    title: 'Best Of',
    image: 'sunny',
    alt: 'Italian Greyhound in a blue hood',
    copy: 'A close-up in a blue hood.'
  }
}

const dialog = document.querySelector('#detail-dialog')
const title = document.querySelector('#detail-title')
const image = document.querySelector('#detail-image')
const copy = document.querySelector('#detail-copy')

document.querySelectorAll('[data-dialog]').forEach(button => {
  button.addEventListener('click', () => {
    const highlight = highlights[button.dataset.dialog]
    const photo = button.querySelector('img')
    const imageSource = highlight
      ? (highlight.image ? 'media/' + highlight.image + '.webp' : null)
      : photo.getAttribute('src')
    title.textContent = highlight ? highlight.title : button.querySelector('span').textContent
    copy.textContent = highlight?.copy ?? ''
    copy.hidden = !copy.textContent
    image.hidden = !imageSource
    if (imageSource) {
      image.src = imageSource
      image.alt = highlight?.alt ?? photo.alt
    } else {
      image.removeAttribute('src')
      image.alt = ''
    }
    dialog.showModal()
  })
})

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})


;(() => {
const posts = [
  {
    "id": "whimsical",
    "title": "Feeling whimsical",
    "caption": "Feeling whimsical💜💫\n\nEntering 2026 AFAP (as fashionable as possible)\n\n#iggy #italiangreyhound #dogsofinstagram",
    "files": [
      "Feeling whimsical💜💫Entering 2026 AFAP (as fashionable as possible)#iggy #italiangreyhound #dog.jpg",
      "Feeling whimsical💜💫Entering 2026 AFAP (as fashionable as possible)#iggy #italiangreyhound #dog (1).jpg",
      "Feeling whimsical💜💫Entering 2026 AFAP (as fashionable as possible)#iggy #italiangreyhound #dog (2).jpg"
    ],
    "comments": [
      [
        "painting_tails",
        "I hear Paris calling daaaarling 👏😍👏😍"
      ],
      [
        "charliefeeneyart",
        "Where can I get a babushka for my Iggy"
      ]
    ]
  },
  {
    "id": "ghost",
    "title": "She’s baaaaack 👻",
    "caption": "She’s baaaaack👻\n\nWe are so excited to be sharing the photos from this year’s ghost photoshoot. We love how they turned out! As always, Nola did amazing. She loves dressing up in her ghost costume and being the center of attention. The best part is how much joy she spreads while doing it.\n\nHappy spooky szn!\n\n#iggy #italiangreyhound #dogsofinstagram ghostphotoshoot",
    "files": [
      "She’s baaaaack👻We are so excited to be sharing the photos from this year’s ghost photoshoot. We.mp4"
    ],
    "comments": [
      [
        "tiffanymamone",
        "The way she STUFFED her nose in that sheet so quickly 😂😍"
      ],
      [
        "lifewithhugh",
        "The spooky background choices"
      ],
      [
        "dakotah_rae7676",
        "Soooo good!! The car is perfect!!!"
      ]
    ]
  },
  {
    "id": "divas",
    "title": "Two absolute divas",
    "caption": "POV: you pulled over two absolute DIVAS❤️🔥\n\nAnd just so we’re clear... you saw nothing and they’re definitely not paying a ticket 💅\n\nphotos by @boop__club (we’re obsessed!!)\n\n#iggy #italiangreyhound #dogsofinstagram",
    "files": [
      "POV- you pulled over two absolute DIVAS❤️_🔥And just so we’re clear… you saw nothing and they’re.jpg",
      "POV- you pulled over two absolute DIVAS❤️_🔥And just so we’re clear… you saw nothing and they’re (1).jpg",
      "POV- you pulled over two absolute DIVAS❤️_🔥And just so we’re clear… you saw nothing and they’re (2).jpg",
      "POV- you pulled over two absolute DIVAS❤️_🔥And just so we’re clear… you saw nothing and they’re (3).jpg",
      "POV- you pulled over two absolute DIVAS❤️_🔥And just so we’re clear… you saw nothing and they’re (4).jpg",
      "POV- you pulled over two absolute DIVAS❤️_🔥And just so we’re clear… you saw nothing and they’re (5).jpg",
      "POV- you pulled over two absolute DIVAS❤️_🔥And just so we’re clear… you saw nothing and they’re (7).jpg",
      "POV- you pulled over two absolute DIVAS❤️_🔥And just so we’re clear… you saw nothing and they’re (8).jpg"
    ],
    "comments": [
      [
        "boop__club",
        "the most stylish divas ever 👏❤️ loved capturing this Thelma and Louise moment😍🚘"
      ],
      [
        "isaacandnoah",
        "Everything about this is iconic! 🤩🤩"
      ],
      [
        "yrmoonwa12",
        "Epic! 🙌"
      ],
      [
        "katzisabella1",
        "No payment required. They were serving looks❤️❤️"
      ]
    ]
  },
  {
    "id": "birthday",
    "title": "Sprout turns three",
    "caption": "Sprout is 3🥹💞\n\nHappy birthday baby poot! We love you!\nSprout spent her bday at the pumpkin patch (see last photo), running around in the forest, and absolutely HOUSING a pup cup. It was a successful birthday if you ask her.\n\nHere’s to many more years of spook!\n\n#iggy #italiangreyhound #dogsofinstagram",
    "files": [
      "Sprout is 3🥹💞Happy birthday baby poot! We love you! Sprout spent her bday at the pumpkin patch.jpg",
      "Sprout is 3🥹💞Happy birthday baby poot! We love you! Sprout spent her bday at the pumpkin patch (1).jpg",
      "Sprout is 3🥹💞Happy birthday baby poot! We love you! Sprout spent her bday at the pumpkin patch (2).jpg",
      "Sprout is 3🥹💞Happy birthday baby poot! We love you! Sprout spent her bday at the pumpkin patch (3).jpg"
    ],
    "comments": [
      [
        "iamsnow1031",
        "Happy 3rd birthday Sprout 🥳🎈🐶"
      ],
      [
        "isaacandnoah",
        "HBD little Sprout! ❤️"
      ],
      [
        "earthyemily_02",
        "Happy birthday!"
      ],
      [
        "mendo.the.vizsla",
        "Happy Birthday princess 👑 Sprout 🌱"
      ]
    ]
  },
  {
    "id": "camp",
    "title": "Camp Weasel",
    "caption": "Welcome to Camp Weasel, where snoots are long and badges are awarded for stinky behavior🏕️\n\n#iggy #italiangreyhound #dogsofinstagram",
    "files": [
      "Welcome to Camp Weasel, where snoots are long and badges are awarded for stinky behavior🏕️#iggy.jpg",
      "Welcome to Camp Weasel, where snoots are long and badges are awarded for stinky behavior🏕️#iggy (1).jpg",
      "Welcome to Camp Weasel, where snoots are long and badges are awarded for stinky behavior🏕️#iggy (2).jpg",
      "Welcome to Camp Weasel, where snoots are long and badges are awarded for stinky behavior🏕️#iggy (3).jpg",
      "Welcome to Camp Weasel, where snoots are long and badges are awarded for stinky behavior🏕️#iggy (4).jpg"
    ],
    "comments": [
      [
        "nolatheiggy",
        "Who saw the cheeky kiss at the end👀"
      ],
      [
        "iggies.roo.and.lyra",
        "What a fun summertime adventure🏕️"
      ],
      [
        "laussie_aussie",
        "They’re so adorable in those sun visors. Also, I may have (read: definitely did) booped a snoot or two. ❤️❤️☀️"
      ],
      [
        "rickvicksash",
        "Love these!!!! I love the way their ears are sticking out of the visors!!!❤️❤️"
      ]
    ]
  },
  {
    "id": "sprout-video",
    "title": "Meet Sprout",
    "caption": "Anyway, meet Sprout!\n\nMy little Smoiley McSmoilson☺️\n\n#iggy #italiangreyhound #dogsofinstagram",
    "files": [
      "Anyway, meet Sprout!My little Smoiley McSmoilson☺️#iggy #italiangreyhound #dogsofinstagram.mp4"
    ],
    "comments": [
      [
        "r_shlds",
        "I love her little boba eyes. ⚫👄⚫"
      ],
      [
        "katzisabella1",
        "That smile❤️"
      ],
      [
        "mendo.the.vizsla",
        "Sprout is just happy to be here 😂"
      ],
      [
        "bcjcw83",
        "❤️ Sprout you have the sweetest smile❣️"
      ]
    ]
  },
  {
    "id": "captain",
    "title": "O captain, my captain",
    "caption": "O captain, my captain ⚓\n\n#iggy #italiangreyhound #dogsofinstagram",
    "files": [
      "O captain, my captain ⚓️#iggy #italiangreyhound #dogsofinstagram.jpg",
      "O captain, my captain ⚓️#iggy #italiangreyhound #dogsofinstagram (1).jpg",
      "O captain, my captain ⚓️#iggy #italiangreyhound #dogsofinstagram (2).jpg"
    ],
    "comments": [
      [
        "laussie_aussie",
        "Aye, Captain, I’d sail with you anywhere! ⚓😘"
      ],
      [
        "miss.lily.bliss",
        "Sweetheart Sprout"
      ],
      [
        "takemet0tokyo",
        "Captain Sprout is the best captain 😍⚓"
      ],
      [
        "fatimagneves",
        "Riqueza ❤️😍"
      ],
      [
        "noodleboy_jax",
        "Land ho, captain! 🌊🏝️"
      ]
    ]
  },
  {
    "id": "calendar",
    "title": "The 2027 calendar",
    "caption": "Our 2027 Calendar is here🩷💙\n\nEach month features one of our favorite photos to ensure you have a smile on your face all year long.\n\nClick the link in our bio to get yours!\n\n#2027 #dogsofinstagram #italiangreyhound #iggy",
    "files": [
      "Our 2027 Calendar is here🩷💙Each month features one of our favorite photos to ensure you have a.jpg",
      "Our 2027 Calendar is here🩷💙Each month features one of our favorite photos to ensure you have a (1).jpg",
      "Our 2027 Calendar is here🩷💙Each month features one of our favorite photos to ensure you have a (2).jpg"
    ],
    "comments": [
      [
        "roswell_weenie",
        "Yay🙌🙌 it’s looks great!!!"
      ],
      [
        "mendo.the.vizsla",
        "Love it 😍❤️"
      ],
      [
        "jenuinely_virgo",
        "🙌🙌🙌"
      ],
      [
        "kristen.mccown",
        "❤️❤️❤️"
      ],
      [
        "naty_13correa",
        "😍😍😍🔥🔥🔥"
      ]
    ]
  },
  {
    "id": "fourth",
    "title": "Fourth of July",
    "caption": "Happy 4th from these Star-Spangled girlies🇺🇸🌟\n\n#iggy #italiangreyhound #dogsofinstagram #4thofjuly",
    "files": [
      "Happy 4th from these Star-Spangled girlies🇺🇸🌟#iggy #italiangreyhound #dogsofinstagram #4thofj.jpg",
      "Happy 4th from these Star-Spangled girlies🇺🇸🌟#iggy #italiangreyhound #dogsofinstagram #4thofj (1).jpg"
    ],
    "comments": [
      [
        "allgoodpetsupplies",
        "Happy 4th of july to all the paws and parents! 🐾🇺🇸"
      ],
      [
        "delilah.haddad.6",
        "Enjoy celebrating this special day, sweethearts.❤️🤍💙🇺🇸"
      ],
      [
        "andrea.shaw.39589149",
        "❤️❤️❤️❤️❤️👏👏👏👏"
      ],
      [
        "lovemargot.co",
        "🇺🇸"
      ],
      [
        "globalpetexpo",
        "Happy 4th of July! 🎉"
      ],
      [
        "bubbaslifenow",
        "Awwww"
      ]
    ]
  },
  {
    "id": "cinco",
    "title": "Cinco de Mayo",
    "caption": "Happy Cinco de Mayo from these two taquitos 🎊🌮",
    "files": [
      "Happy Cinco de Mayo from these two taquitos🎊🌮#iggy #italiangreyhound #dogsofinstagram #cincode.jpg",
      "Happy Cinco de Mayo from these two taquitos🎊🌮#iggy #italiangreyhound #dogsofinstagram #cincode (1).jpg",
      "Happy Cinco de Mayo from these two taquitos🎊🌮#iggy #italiangreyhound #dogsofinstagram #cincode (2).jpg"
    ],
    "comments": []
  },
  {
    "id": "her-world",
    "title": "It’s her world",
    "caption": "It’s her world, I’m just living in it 💅🏼",
    "files": [
      "It’s her world, I’m just living in it💅🏼Thanks @memorylanemotors for letting us shoot in this s.mp4"
    ],
    "comments": []
  },
  {
    "id": "thankful",
    "title": "Thankful for Dad",
    "caption": "List of things Nola is thankful for: Dad\n\n#iggy #italiangreyhound #dogsofinstagram",
    "files": [
      "List of things Nola is thankful for- Dad#iggy #italiangreyhound #dogsofinstagram.mp4"
    ],
    "comments": [
      [
        "snootcuties",
        "Your happiness metronome"
      ],
      [
        "fifi.sheherazadig",
        "Oh wow, the cutest of all time..❤️❤️❤️"
      ],
      [
        "mendo.the.vizsla",
        "The tail 🥹💛"
      ],
      [
        "cantnotprocrastinate",
        "They look similar"
      ]
    ]
  }
]

// Set this to your deployed Cloudflare Worker URL to enable shared discussion.
const discussionURL = ''

const element = (tag, className = '', text = '') => {
  const node = document.createElement(tag)
  node.className = className
  node.textContent = text
  return node
}
const button = (label, className = 'button secondary') => {
  const node = element('button', className, label)
  node.type = 'button'
  return node
}
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback }
  catch { return fallback }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) }
  catch {}
}

const profileSource = element('a', 'profile-source', '@nolatheiggy')
profileSource.href = 'https://www.instagram.com/nolatheiggy/'
profileSource.target = '_blank'
profileSource.rel = 'noopener noreferrer'
const badge = element('span', 'source-badge', '✓')
badge.setAttribute('aria-hidden', 'true')
profileSource.append(badge)
profileSource.setAttribute('aria-label', '@nolatheiggy, verified original profile')
profileSource.title = 'Verified original profile'
document.querySelector('.profile .actions a[href*="instagram.com"]')?.remove()
document.querySelector('.profile-title').before(profileSource)

const styles = element('style')
styles.textContent = [
  '.profile-source { display:inline-flex; align-items:center; gap:6px; color:var(--ink); font-weight:700; font-size:.85rem; margin:0 0 6px }',
  '.source-badge { width:18px; height:18px; display:inline-grid; place-items:center; background:#0095f6; color:white; font-weight:800; font-size:12px; clip-path:polygon(50% 0,62% 11%,78% 7%,84% 23%,97% 31%,94% 47%,100% 61%,86% 71%,82% 88%,65% 88%,50% 100%,36% 88%,19% 89%,15% 73%,1% 62%,7% 48%,3% 32%,17% 24%,22% 8%,38% 11%) }',
  '.source-label,.discussion-note { color:var(--muted); font-size:.82rem }',
  '.gallery-bar { gap:10px; flex-wrap:wrap } .gallery-bar h2 { margin-right:auto }',
  '.highlights { overflow-x:auto; justify-content:flex-start; padding:4px; scrollbar-width:thin }',
  '.highlights .highlight { flex:0 0 74px }',
  '.photo-grid { grid-template-columns:repeat(4,minmax(0,1fr)); gap:2px }',
  '.photo-grid .photo-card { display:block; width:100%; aspect-ratio:3/4; border-radius:3px }',
  '.photo-grid .photo-card img,.photo-grid .photo-card video { display:block; width:100%; height:100%; aspect-ratio:auto; object-fit:cover }',
  '.photo-grid .photo-card > span { position:absolute; width:1px; height:1px; padding:0; overflow:hidden; clip-path:inset(50%); white-space:nowrap }',
  '.gallery-bar button[aria-pressed="true"] { color:var(--accent); background:var(--soft) }',
  '.gallery-more { display:flex; justify-content:center; margin-top:22px }',
  '.gallery-more .button { min-width:140px }',
  '@media(max-width:680px){.photo-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.highlights .highlight{flex-basis:65px}}',
  '.gallery-badge { position:absolute; top:8px; right:8px; padding:4px 7px; background:#201b2be8; color:white; border-radius:6px }',
  '#nola-gallery-post { width:min(980px,calc(100% - 24px)); overflow:auto }',
  '.post-layout { display:grid; grid-template-columns:minmax(0,1.24fr) minmax(0,1fr) }',
  '.post-stage { background:#17121e; color:white; display:grid; align-content:center; touch-action:pan-y }',
  '.post-media { position:relative; min-width:0 }',
  '.post-caption .caption-tag { color:var(--accent-strong); font-weight:600 }',
  '.gallery-badge.gallery-stack { width:32px; height:29px; display:grid; place-items:center; padding:0 }',
  '.gallery-stack-mark { width:12px; height:12px; background:#fff; border-radius:3px; position:relative; transform:translate(-1px,-1px) }',
  '.gallery-stack-mark::after { content:""; position:absolute; inset:3px -3px -3px 3px; border:1px solid #fff; border-radius:3px }',
  '.slide-feedback { position:absolute; top:12px; left:50%; transform:translateX(-50%); z-index:1; display:flex; align-items:center; gap:8px; width:max-content; max-width:calc(100% - 24px); padding:6px 9px; border-radius:8px; background:#17121ee8; color:#fff; font-size:.82rem }',
  '.post-frame { width:100%; height:min(66dvh,620px) }',
  '.post-frame img,.post-frame video { display:block; width:100%; height:100%; object-fit:contain }',
  '.carousel-nav { position:absolute; inset:0; pointer-events:none }',
  '.carousel-nav button { pointer-events:auto }',
  '.carousel-nav > button[data-prev],.carousel-nav > button[data-next] { position:absolute; top:50%; transform:translateY(-50%); display:grid; place-items:center; width:36px; height:36px; padding:0; border:0; border-radius:50%; background:#ffffffed; color:#21172c; font-size:1.45rem; line-height:1; box-shadow:0 1px 6px #0006 }',
  '.carousel-nav > button[data-prev] { left:10px } .carousel-nav > button[data-next] { right:10px }',
  '.carousel-nav button:disabled { visibility:hidden }',
  '.carousel-dots { position:absolute; inset:auto 52px 9px; display:flex; justify-content:center; flex-wrap:wrap; gap:1px }',
  '.carousel-dots button { width:24px; height:26px; border:0; padding:0; display:grid; place-items:center; background:transparent }',
  '.carousel-dots button::before { content:""; width:7px; height:7px; border-radius:50%; background:#ffffff9c; box-shadow:0 0 3px #000a }',
  '.carousel-dots button[aria-current="true"]::before { background:#fff; width:9px; height:9px }',
  '.discussion-panel { padding:22px; max-height:78dvh; overflow:auto; min-width:0 }',
  '.post-author-bar { margin:-22px -22px 16px; padding:13px 62px 13px 22px; border-bottom:1px solid var(--line) }',
  '.post-author { display:inline-flex; gap:8px; align-items:center; color:var(--ink); font-weight:700; font-size:.875rem; min-height:34px }',
  '.post-author .source-badge { flex:0 0 15px; width:15px; height:15px; font-size:10px }',
  '.post-author-avatar { display:block; width:34px; height:34px; object-fit:cover; border-radius:50%; border:1px solid var(--line) }',
  '.post-caption-block { display:flex; gap:10px; align-items:flex-start; margin-bottom:16px }',
  '.post-caption-block > .post-author-avatar { flex-shrink:0 }',
  '.post-caption-copy { min-width:0 }',
  '.post-caption-copy .post-author { min-height:0; margin-bottom:4px }',
  '.post-caption { margin:0 }',
  '@media(max-width:680px){.post-author-bar{margin:-16px -16px 12px;padding:12px 58px 12px 16px}}',
  '.post-caption,.discussion-list { overflow-wrap:anywhere } .post-caption { white-space:pre-wrap }',
  '.post-actions,.discussion-actions { display:flex; flex-wrap:wrap; align-items:center; gap:6px }',
  '.post-actions button[aria-pressed="true"],.discussion-actions button[aria-pressed="true"] { color:var(--accent); background:var(--soft) }',
  '.discussion-list,.discussion-thread { list-style:none; padding:0 } .discussion-thread { margin:8px 0 4px 12px; padding-left:12px; border-left:1px solid var(--line) }',
  '.discussion-list > li { border-top:1px solid var(--line); padding:10px 0 } .discussion-list p { margin:4px 0 }',
  '.comment-content { display:grid; grid-template-columns:34px minmax(0,1fr); gap:10px; align-items:start }',
  '.comment-avatar { display:block; width:34px; height:34px; border-radius:50%; object-fit:cover; background:var(--soft) }',
  '.avatar-picker { display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin:7px 0 }',
  '.avatar-picker .button { min-height:34px; padding:3px 9px }',
  '.avatar-feedback:empty { display:none }',
  '.discussion-actions button { padding:3px 7px; min-height:32px; border:1px solid var(--line); background:var(--bg); border-radius:6px; font-size:.85rem }',
  '.discussion-form { display:flex; gap:6px; margin-top:6px } .discussion-form input,.share-url { min-width:0; width:100%; border:1px solid var(--line); border-radius:8px; color:var(--ink); background:var(--panel); padding:8px; font:inherit }',
  '.discussion-status:empty { display:none } .discussion-status { margin:9px 0; color:var(--accent) }',
  '.post-bookmark { width:12px; height:15px; display:inline-block; margin-right:6px; background:currentColor; vertical-align:middle; clip-path:polygon(0 0,100% 0,100% 100%,50% 70%,0 100%,0 0,20% 20%,20% 62%,50% 44%,80% 62%,80% 20%,20% 20%) }',
  '[aria-pressed="true"] .post-bookmark { clip-path:polygon(0 0,100% 0,100% 100%,50% 70%,0 100%) }',
  '@media(max-width:680px){.post-layout{grid-template-columns:1fr}.discussion-panel{max-height:none;overflow:visible;padding:16px}.post-frame{height:min(50dvh,520px)}}'
].join('\n')
document.head.append(styles)

const gallery = document.querySelector('.photo-grid')
const counter = document.querySelector('.gallery-bar > span')
const filter = button('Saved posts')
const videos = button('Videos')
counter.before(videos, filter)

const more = element('a', 'button secondary', 'View more')
more.href = profileSource.href
more.target = '_blank'
more.rel = 'noopener noreferrer'
const moreRow = element('div', 'gallery-more')
moreRow.append(more)
gallery.after(moreRow)

const modal = element('dialog')
modal.id = 'nola-gallery-post'
modal.setAttribute('aria-labelledby', 'post-name')
modal.innerHTML = [
  '<form method="dialog"><button class="close" aria-label="Close post" autofocus>×</button></form>',
  '<div class="post-layout"><div class="post-stage"><div class="post-media"><div class="post-frame"></div>',
  '<div class="slide-feedback" hidden><span role="status"></span><button class="button secondary" type="button" data-retry-slide hidden>Retry</button></div>',
  '<div class="carousel-nav"><button type="button" data-prev aria-label="Previous image">‹</button>',
  '<div class="carousel-dots"></div><button type="button" data-next aria-label="Next image">›</button>',
  '<span class="visually-hidden" role="status"></span></div></div></div>',
  '<div class="discussion-panel"><h2 id="post-name" class="visually-hidden"></h2>',
  '<header class="post-author-bar"></header>',
  '<div class="post-caption-block"><div class="post-caption-copy"><p class="post-caption"></p></div></div>',
  '<div class="post-actions"><button class="button secondary" type="button" data-heart></button>',
  '<button class="button secondary" type="button" data-save><i class="post-bookmark" aria-hidden="true"></i><span>Save</span></button>',
  '<button class="button secondary" type="button" data-share>Share</button></div>',
  '<input class="share-url" readonly hidden aria-label="Share link">',
  '<h3>Comments</h3><p class="discussion-note" data-source-note>Prefilled comments are quoted from the original posts.</p>',
  '<ul class="discussion-list"></ul><p class="discussion-status" role="status"></p>',
  '<div class="discussion-compose"></div><p class="discussion-note" data-storage-note></p></div></div>'
].join('')
document.body.append(modal)

const find = selector => modal.querySelector(selector)
function postAuthorAvatar() {
  const avatar = element('img', 'post-author-avatar')
  avatar.src = 'media/nola.webp'
  avatar.alt = ''
  avatar.width = avatar.height = 34
  return avatar
}

function postAuthorLink() {
  const link = profileSource.cloneNode(true)
  link.className = 'post-author'
  return link
}

const headerAuthor = postAuthorLink()
headerAuthor.prepend(postAuthorAvatar())
find('.post-author-bar').append(headerAuthor)
find('.post-caption-block').prepend(postAuthorAvatar())
find('.post-caption-copy').prepend(postAuthorLink())

const frame = find('.post-frame')
const dots = find('.carousel-dots')
const slideFeedback = find('.slide-feedback')
const retrySlide = find('[data-retry-slide]')
const previous = find('[data-prev]')
const next = find('[data-next]')
const list = find('.discussion-list')
const status = find('.discussion-status')
const share = find('.share-url')
const compose = find('.discussion-compose')
const note = find('[data-storage-note]')
const visitor = read('nola-discussion-visitor', null) || crypto.randomUUID()
write('nola-discussion-visitor', visitor)
const local = read('nola-discussion-local', {})
const saved = read('nola-bookmarks', {})
let current, discussion, slide, showSaved = false, videosOnly = false, version = 0, busy = false
let replyTarget = null
let slideRequest = 0
const photoCache = new Map()

const avatarChoices = ['nola', 'portrait', 'cap', 'knit', 'sprout', 'sunny', 'purple']
const uploadedAvatar = /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/
let visitorAvatar = read('nola-comment-avatar', '')

function avatarIndex(seed) {
  let hash = 0
  for (const char of seed) hash = (Math.imul(31, hash) + char.codePointAt(0)) >>> 0
  return hash % avatarChoices.length
}

const visitorDefault = 'default-' + avatarIndex(visitor)

function avatarURL(value, seed) {
  if (typeof value === 'string' && value.length <= 16000 && uploadedAvatar.test(value)) return value
  const match = typeof value === 'string' && /^default-([0-6])$/.exec(value)
  return 'media/' + avatarChoices[match ? Number(match[1]) : avatarIndex(seed)] + '.webp'
}

function avatarImage(value, seed) {
  const picture = element('img', 'comment-avatar')
  picture.alt = ''
  picture.width = picture.height = 34
  picture.src = avatarURL(value, seed)
  picture.addEventListener('error', () => { picture.src = 'media/nola.webp' }, { once: true })
  return picture
}

async function prepareAvatar(file) {
  if (file.size > 8 * 1024 * 1024) throw new Error('Choose an image under 8 MB.')
  const bitmap = await createImageBitmap(file)
  try {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 80
    const ctx = canvas.getContext('2d')
    const size = Math.min(bitmap.width, bitmap.height)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, 80, 80)
    ctx.drawImage(bitmap, (bitmap.width - size) / 2, (bitmap.height - size) / 2, size, size, 0, 0, 80, 80)
    const url = canvas.toDataURL('image/jpeg', 0.76)
    if (url.length > 16000 || !uploadedAvatar.test(url)) throw new Error('Choose a different image.')
    return url
  } finally {
    bitmap.close()
  }
}

function renderCaption(caption) {
  const parts = caption.split(/(#[\p{L}\p{M}\p{N}_]+)/gu)
  const nodes = parts.map((part, index) => index % 2
    ? element('span', 'caption-tag', part)
    : document.createTextNode(part))
  find('.post-caption').replaceChildren(...nodes)
}

function media(post, index, thumbnail = false) {
  const file = post.files[index]
  const video = file.endsWith('.mp4')
  const node = element(video ? 'video' : 'img')
  node.src = './' + encodeURIComponent(file) + (video && thumbnail ? '#t=0.1' : '')
  if (video) {
    node.playsInline = true
    node.controls = !thumbnail
    node.muted = thumbnail
    node.preload = 'metadata'
  } else {
    node.alt = thumbnail ? '' : post.title + ' · Photo ' + (index + 1)
    if (thumbnail) node.loading = 'lazy'
  }
  return node
}

function isVideo(post) {
  return post.files[0].toLowerCase().endsWith('.mp4')
}

posts.sort((a, b) => Number(isVideo(b)) - Number(isVideo(a)))

function renderGrid() {
  const visible = showSaved ? posts.filter(post => saved[post.id])
    : videosOnly ? posts.filter(isVideo) : posts
  const item = videosOnly ? ' video' : ' post'
  counter.textContent = visible.length + item + (visible.length === 1 ? '' : 's')
  filter.textContent = showSaved ? 'All posts' : 'Saved posts'
  filter.setAttribute('aria-pressed', String(showSaved))
  videos.textContent = videosOnly ? 'All posts' : 'Videos'
  videos.setAttribute('aria-pressed', String(videosOnly))
  moreRow.hidden = showSaved || videosOnly

  gallery.replaceChildren()
  if (!visible.length) gallery.append(element('p', '', 'No saved posts yet.'))
  for (const post of visible) {
    const card = button('', 'photo-card')
    const video = isVideo(post)
    const stack = !video && post.files.length > 1
    const badge = element('small', 'gallery-badge' + (stack ? ' gallery-stack' : ''), video ? '▶' : '')
    if (stack) badge.append(element('i', 'gallery-stack-mark'))
    badge.setAttribute('aria-hidden', 'true')
    card.setAttribute('aria-label', post.title + (video ? ', video' : ', ' + post.files.length + ' photos'))
    card.append(media(post, 0, true), element('span', '', post.title))
    if (stack || video) card.append(badge)
    card.onclick = () => openPost(post)
    gallery.append(card)
  }
}

function prepareSlide(index) {
  let photo = photoCache.get(index)
  if (!photo) {
    const image = media(current, index)
    const ready = image.decode()
    photo = { image, ready }
    photoCache.set(index, photo)
    ready.catch(() => {
      if (photoCache.get(index) === photo) photoCache.delete(index)
    })
  }
  return photo
}

function showSlideFeedback(message = '', retry = false) {
  slideFeedback.hidden = !message
  slideFeedback.querySelector('span').textContent = message
  retrySlide.hidden = !retry
}

function renderSlide(index) {
  const request = ++slideRequest
  slide = Math.max(0, Math.min(index, current.files.length - 1))
  previous.disabled = slide === 0
  next.disabled = slide === current.files.length - 1
  Array.from(dots.children).forEach((dot, i) => dot.setAttribute('aria-current', String(i === slide)))
  find('.carousel-nav [role="status"]').textContent = 'Photo ' + (slide + 1) + ' of ' + current.files.length
  showSlideFeedback()
  if (isVideo(current)) {
    frame.replaceChildren(media(current, slide))
    return
  }

  const { image, ready } = prepareSlide(slide)
  if (!image.complete || !image.naturalWidth) showSlideFeedback('Loading photo…')
  ready.then(() => {
    if (request !== slideRequest) return
    if (frame.firstChild !== image) frame.replaceChildren(image)
    showSlideFeedback()
  }).catch(() => {
    if (request === slideRequest) showSlideFeedback('This photo couldn’t load.', true)
  })

  for (const neighbor of [slide - 1, slide + 1]) {
    if (neighbor >= 0 && neighbor < current.files.length) prepareSlide(neighbor)
  }
}

function reactionButton(node, target, name) {
  const reaction = discussion?.likes[target] ?? { count: 0, mine: false }
  node.textContent = (reaction.mine ? '♥' : '♡') + ' ' + reaction.count
  node.setAttribute('aria-label', (reaction.mine ? 'Unlike ' : 'Like ') + name + ' (' + reaction.count + ')')
  node.setAttribute('aria-pressed', String(reaction.mine))
  node.disabled = !discussion || busy
  node.onclick = () => mutate('likes', { target, liked: !reaction.mine })
}

function commentRow(comment, nested = false) {
  const row = element('li')
  const content = element('div', 'comment-content')
  const body = element('div')
  body.append(element('strong', '', comment.author || 'Visitor'))
  if (comment.author) body.append(element('span', 'discussion-note', ' · Original comment'))
  body.append(element('p', '', comment.body))
  const actions = element('div', 'discussion-actions')
  const heart = button('', '')
  reactionButton(heart, comment.id, 'comment by ' + (comment.author || 'a visitor'))
  actions.append(heart)
  if (!nested) {
    const reply = button('Reply', '')
    reply.disabled = !discussion || busy
    reply.onclick = () => {
      replyTarget = comment
      renderComposer()
      compose.querySelector('.discussion-form input').focus()
    }
    actions.append(reply)
  }
  body.append(actions)
  content.append(avatarImage(comment.avatar, comment.author || comment.id), body)
  row.append(content)
  return row
}

function renderDiscussion() {
  reactionButton(find('[data-heart]'), 'post', 'post')
  const starter = current.comments.map(([author, body], i) => ({ id: 'ig-' + (i + 1), author: '@' + author, body }))
  const comments = discussion?.comments ?? []
  const parentRows = [...starter, ...comments.filter(comment => !comment.parent)]
  list.replaceChildren()
  for (const comment of parentRows) {
    const row = commentRow(comment)
    const replies = comments.filter(reply => reply.parent === comment.id)
    if (replies.length) {
      const thread = element('ul', 'discussion-thread')
      thread.append(...replies.map(reply => commentRow(reply, true)))
      row.append(thread)
    }
    list.append(row)
  }
  if (!parentRows.length) list.append(element('li', '', 'Be the first to comment.'))
  find('[data-source-note]').hidden = !starter.length
  compose.querySelector('button[type="submit"]').disabled = !discussion || busy
}

function avatarPicker() {
  const picker = element('div', 'avatar-picker')
  const preview = avatarImage(visitorAvatar || visitorDefault, visitor)
  const pickerButton = button('Upload avatar')
  const remove = button('Use default')
  const fileInput = element('input')
  const feedback = element('span', 'discussion-note avatar-feedback')
  feedback.setAttribute('role', 'status')
  fileInput.type = 'file'
  fileInput.accept = 'image/jpeg,image/png,image/webp,image/avif,image/gif'
  fileInput.hidden = true
  remove.hidden = !visitorAvatar
  pickerButton.onclick = () => fileInput.click()
  remove.onclick = () => {
    visitorAvatar = ''
    write('nola-comment-avatar', visitorAvatar)
    preview.src = avatarURL(visitorDefault, visitor)
    remove.hidden = true
    feedback.textContent = ''
  }
  fileInput.onchange = async () => {
    const file = fileInput.files[0]
    if (!file) return
    pickerButton.disabled = remove.disabled = true
    const submit = compose.querySelector('button[type="submit"]')
    submit.disabled = true
    feedback.textContent = ''
    try {
      const url = await prepareAvatar(file)
      if (!picker.isConnected) return
      visitorAvatar = url
      write('nola-comment-avatar', url)
      preview.src = url
      remove.hidden = false
    } catch (error) {
      if (picker.isConnected) feedback.textContent = file.size > 8 * 1024 * 1024
        ? error.message : 'Couldn’t open that image. Try a JPEG, PNG, or WebP.'
    } finally {
      fileInput.value = ''
      pickerButton.disabled = remove.disabled = false
      submit.disabled = !discussion || busy
    }
  }
  picker.append(preview, pickerButton, remove, fileInput, feedback)
  return picker
}

function renderComposer(draft = '') {
  const form = element('form', 'discussion-form')
  const label = replyTarget ? 'Reply to ' + (replyTarget.author || 'visitor') : 'Add a comment'
  const input = element('input')
  input.required = true
  input.maxLength = 280
  input.value = draft
  input.placeholder = label + '…'
  input.setAttribute('aria-label', label)
  const submit = button(replyTarget ? 'Reply' : 'Post', 'button primary')
  submit.type = 'submit'
  form.append(input, submit)
  form.onsubmit = async event => {
    event.preventDefault()
    const body = input.value.trim()
    if (!body) return
    const id = input.dataset.pending || crypto.randomUUID()
    input.dataset.pending = id
    const avatar = visitorAvatar || visitorDefault
    if (await mutate('comments', { id, parent: replyTarget?.id ?? null, body, avatar })) {
      replyTarget = null
      renderComposer()
    }
  }
  input.addEventListener('input', () => { delete input.dataset.pending })
  compose.replaceChildren()
  if (replyTarget) {
    const cancel = button('Cancel reply')
    cancel.onclick = () => { replyTarget = null; renderComposer(input.value) }
    compose.append(cancel)
  }
  compose.append(avatarPicker(), form)
  submit.disabled = !discussion || busy
}

async function api(id, route = '', method = 'GET', payload) {
  const headers = { 'X-Nola-Visitor': visitor }
  if (payload) headers['Content-Type'] = 'application/json'
  const response = await fetch(discussionURL.replace(/\/+$/, '') + '/posts/' + id + route, {
    method, headers, body: payload ? JSON.stringify(payload) : undefined
  })
  if (!response.ok) throw new Error('Discussion request failed')
  return response.json()
}

async function mutate(section, data) {
  if (busy || !discussion) return false
  const requestVersion = version
  const id = current.id
  busy = true
  status.textContent = ''
  renderDiscussion()
  const input = compose.querySelector('.discussion-form input')
  input.readOnly = true
  let success = false
  try {
    if (discussionURL) {
      await api(id, '/' + section, section === 'likes' ? 'PUT' : 'POST', data)
      const result = await api(id)
      if (version === requestVersion) discussion = result
    } else {
      if (section === 'comments') discussion.comments.push(data)
      else discussion.likes[data.target] = { count: Number(data.liked), mine: data.liked }
      write('nola-discussion-local', local)
    }
    success = true
  } catch {
    if (version === requestVersion) status.textContent = 'Couldn’t refresh discussion. Try again.'
  } finally {
    if (version === requestVersion) {
      busy = false
      input.readOnly = false
      renderDiscussion()
    }
  }
  return success && version === requestVersion
}

async function openPost(post) {
  const requestVersion = ++version
  current = post
  busy = false
  discussion = discussionURL ? null : (local[post.id] ??= { comments: [], likes: {} })
  replyTarget = null
  status.textContent = discussionURL ? 'Loading comments…' : ''
  note.textContent = discussionURL ? 'Bookmarks stay in this browser.' : 'Comments, replies, likes and bookmarks are stored in this browser.'
  find('#post-name').textContent = post.title
  renderCaption(post.caption)
  photoCache.clear()
  frame.replaceChildren()
  share.hidden = true
  const bookmark = find('[data-save]')
  bookmark.querySelector('span').textContent = saved[post.id] ? 'Saved' : 'Save'
  bookmark.setAttribute('aria-pressed', String(Boolean(saved[post.id])))
  bookmark.onclick = () => {
    saved[post.id] = !saved[post.id]
    write('nola-bookmarks', saved)
    bookmark.querySelector('span').textContent = saved[post.id] ? 'Saved' : 'Save'
    bookmark.setAttribute('aria-pressed', String(saved[post.id]))
  }
  find('.carousel-nav').hidden = post.files.length === 1
  dots.replaceChildren(...post.files.map((_, index) => {
    const dot = button('', '')
    dot.setAttribute('aria-label', 'Photo ' + (index + 1))
    dot.onclick = () => renderSlide(index)
    return dot
  }))
  renderSlide(0)
  renderComposer()
  renderDiscussion()
  modal.showModal()

  if (!discussionURL) return
  try {
    const result = await api(post.id)
    if (version !== requestVersion) return
    discussion = result
    status.textContent = ''
    renderDiscussion()
  } catch {
    if (version === requestVersion) status.textContent = 'Shared comments are unavailable. Reopen the post to retry.'
  }
}

previous.onclick = () => renderSlide(slide - 1)
next.onclick = () => renderSlide(slide + 1)
retrySlide.onclick = () => renderSlide(slide)
filter.onclick = () => {
  showSaved = !showSaved
  videosOnly = false
  renderGrid()
}
videos.onclick = () => {
  videosOnly = !videosOnly
  showSaved = false
  renderGrid()
}
find('[data-share]').onclick = () => {
  const url = new URL(location.href)
  url.searchParams.set('post', current.id)
  share.value = url.href
  share.hidden = false
  share.focus()
  share.select()
}

modal.addEventListener('keydown', event => {
  if (event.target.matches('input, video') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  if (current.files.length < 2) return
  event.preventDefault()
  renderSlide(slide + (event.key === 'ArrowRight' ? 1 : -1))
})
let touch
frame.addEventListener('touchstart', event => { touch = event.touches.length === 1 ? event.touches[0] : null }, { passive: true })
frame.addEventListener('touchcancel', () => { touch = null }, { passive: true })
frame.addEventListener('touchend', event => {
  if (!touch || current.files.length < 2) return
  const end = event.changedTouches[0]
  const x = end.clientX - touch.clientX
  const y = end.clientY - touch.clientY
  touch = null
  if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) renderSlide(slide + (x < 0 ? 1 : -1))
}, { passive: true })

modal.addEventListener('click', event => { if (event.target === modal) modal.close() })
modal.addEventListener('close', () => {
  if (modal.open) return
  version++
  slideRequest++
  photoCache.clear()
  frame.replaceChildren()
  if (showSaved) renderGrid()
})

renderGrid()
const linked = posts.find(post => post.id === new URLSearchParams(location.search).get('post'))
if (linked) openPost(linked)
})()
