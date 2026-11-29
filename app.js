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
