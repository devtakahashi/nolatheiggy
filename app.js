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
document.querySelector('.profile-copy .handle').after(profileSource)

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
  '.post-frame img,.post-frame video { display:block; width:100%; height:min(66dvh,620px); object-fit:contain }',
  '.carousel-nav { display:flex; align-items:center; justify-content:center; gap:8px; padding:7px }',
  '.carousel-dots { display:flex; justify-content:center; flex-wrap:wrap }',
  '.carousel-nav button { background:transparent; border:0; color:#bcb2ca; min-width:27px; min-height:32px; padding:0 }',
  '.carousel-nav button[aria-current="true"] { color:white } .carousel-nav button:disabled { opacity:.35; cursor:default }',
  '.carousel-nav > button { background:#382d49; border-radius:50%; min-width:34px; font-size:1.25rem }',
  '.discussion-panel { padding:22px; max-height:78dvh; overflow:auto; min-width:0 }',
  '.discussion-panel h2 { margin:0 38px 10px 0; font-family:Georgia,serif }',
  '.post-caption,.discussion-list { overflow-wrap:anywhere } .post-caption { white-space:pre-wrap }',
  '.post-actions,.discussion-actions { display:flex; flex-wrap:wrap; align-items:center; gap:6px }',
  '.post-actions button[aria-pressed="true"],.discussion-actions button[aria-pressed="true"] { color:var(--accent); background:var(--soft) }',
  '.discussion-list,.discussion-thread { list-style:none; padding:0 } .discussion-thread { margin:8px 0 4px 12px; padding-left:12px; border-left:1px solid var(--line) }',
  '.discussion-list > li { border-top:1px solid var(--line); padding:10px 0 } .discussion-list p { margin:4px 0 }',
  '.discussion-actions button { padding:3px 7px; min-height:32px; border:1px solid var(--line); background:var(--bg); border-radius:6px; font-size:.85rem }',
  '.discussion-form { display:flex; gap:6px; margin-top:6px } .discussion-form input,.share-url { min-width:0; width:100%; border:1px solid var(--line); border-radius:8px; color:var(--ink); background:var(--panel); padding:8px; font:inherit }',
  '.discussion-status:empty { display:none } .discussion-status { margin:9px 0; color:var(--accent) }',
  '.post-bookmark { width:12px; height:15px; display:inline-block; margin-right:6px; background:currentColor; vertical-align:middle; clip-path:polygon(0 0,100% 0,100% 100%,50% 70%,0 100%,0 0,20% 20%,20% 62%,50% 44%,80% 62%,80% 20%,20% 20%) }',
  '[aria-pressed="true"] .post-bookmark { clip-path:polygon(0 0,100% 0,100% 100%,50% 70%,0 100%) }',
  '@media(max-width:680px){.post-layout{grid-template-columns:1fr}.discussion-panel{max-height:none;overflow:visible;padding:16px}.post-frame img,.post-frame video{height:min(50dvh,520px)}}'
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
  '<div class="post-layout"><div class="post-stage"><div class="post-frame"></div>',
  '<div class="carousel-nav"><button type="button" data-prev aria-label="Previous image">‹</button>',
  '<div class="carousel-dots"></div><button type="button" data-next aria-label="Next image">›</button>',
  '<span class="visually-hidden" role="status"></span></div></div>',
  '<div class="discussion-panel"><h2 id="post-name"></h2><p class="post-caption"></p>',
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
const frame = find('.post-frame')
const dots = find('.carousel-dots')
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
    const badge = element('small', 'gallery-badge', video ? '▶' : '▣')
    badge.setAttribute('aria-hidden', 'true')
    card.setAttribute('aria-label', post.title + (video ? ', video' : ', ' + post.files.length + ' photos'))
    card.append(media(post, 0, true), element('span', '', post.title), badge)
    card.onclick = () => openPost(post)
    gallery.append(card)
  }
}

function renderSlide(index) {
  slide = Math.max(0, Math.min(index, current.files.length - 1))
  frame.replaceChildren(media(current, slide))
  previous.disabled = slide === 0
  next.disabled = slide === current.files.length - 1
  Array.from(dots.children).forEach((dot, i) => dot.setAttribute('aria-current', String(i === slide)))
  find('.carousel-nav [role="status"]').textContent = 'Photo ' + (slide + 1) + ' of ' + current.files.length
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
  const label = element('strong', '', comment.author || 'Visitor')
  row.append(label)
  if (comment.author) row.append(element('span', 'discussion-note', ' · Original comment'))
  row.append(element('p', '', comment.body))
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
      compose.querySelector('input').focus()
    }
    actions.append(reply)
  }
  row.append(actions)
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
    if (await mutate('comments', { id, parent: replyTarget?.id ?? null, body })) {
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
  compose.append(form)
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
  const input = compose.querySelector('input')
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
  find('.post-caption').textContent = post.caption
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
    const dot = button('●', '')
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
  version++
  frame.replaceChildren()
  if (showSaved) renderGrid()
})

renderGrid()
const linked = posts.find(post => post.id === new URLSearchParams(location.search).get('post'))
if (linked) openPost(linked)
})()
