import { story } from '../content'
import { BIRTHDAY } from './keepsakes'

const galleryPages = story.gallery.moments.map((moment, index) => ({
  id: `khoanh-khac-${index + 1}`,
  kind: 'photo',
  image: moment.image,
  alt: moment.alt,
  index: moment.index,
  caption: moment.caption,
}))

// Xếp theo cặp để khi mở đôi thì một bên là ảnh, một bên là chữ, giữ nguyên mạch bản gốc.
const pages = [
  {
    id: 'mo-dau',
    kind: 'text',
    title: story.intro.title,
    lines: [story.intro.subtitle],
  },
  {
    id: 'mo-dau-anh',
    kind: 'photo',
    image: story.intro.background,
    alt: story.intro.alt,
  },
  {
    id: 'lan-dau-anh',
    kind: 'photo',
    image: story.firstMeet.image,
    position: story.firstMeet.position,
    alt: story.firstMeet.imageAlt,
  },
  {
    id: 'lan-dau',
    kind: 'text',
    title: story.firstMeet.title,
    lines: [story.firstMeet.body],
  },
  {
    id: 'di-choi',
    kind: 'text',
    title: story.gallery.title,
    lines: [story.gallery.intro],
  },
  ...galleryPages,
  {
    id: 'lang-nghe',
    kind: 'text',
    title: story.listening.title,
    lines: [story.listening.intro],
  },
  {
    id: 'lang-nghe-loi',
    kind: 'quotes',
    quotes: story.listening.quotes,
  },
  {
    id: 'hau-truong',
    kind: 'text',
    title: story.behindScenes.title,
    lines: story.behindScenes.lines,
    note: story.behindScenes.note,
  },
  {
    id: 'thuoc-phim',
    kind: 'video',
    eyebrow: story.video.chapter,
    src: story.video.src,
    poster: story.video.poster,
    caption: story.video.caption,
  },
  {
    id: 'la-thu',
    kind: 'letter',
    eyebrow: 'Lá thư của fan',
  },
]

// Trên sổ tay dọc chỉ có một trang mỗi lần nên hai đoạn đầu được gộp ảnh vào cùng chữ.
const mobilePages = [
  {
    id: 'mo-dau',
    kind: 'photoText',
    title: story.intro.title,
    lines: [story.intro.subtitle],
    image: story.intro.background,
    alt: story.intro.alt,
  },
  {
    id: 'lan-dau',
    kind: 'photoText',
    title: story.firstMeet.title,
    lines: [story.firstMeet.body],
    image: story.firstMeet.image,
    position: story.firstMeet.position,
    alt: story.firstMeet.imageAlt,
  },
  ...pages.slice(4),
]

const notebookContent = {
  cover: {
    eyebrow: story.letter.route,
    stamp: BIRTHDAY,
    title: 'Gửi người đẹp',
  },
  nav: {
    prev: 'Trang trước',
    next: 'Trang sau',
    hint: 'Kéo mép trang để lật',
  },
  pages,
  mobilePages,
  letter: story.letter,
}

export default notebookContent
