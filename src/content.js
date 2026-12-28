const introPhoto = new URL('../image/ghe-da.jpg', import.meta.url).href
const beachPhoto = new URL('../image/khuyen.jpg', import.meta.url).href
const posePhoto = new URL('../image/tao-dang.jpg', import.meta.url).href
const cafePhoto = new URL('../image/ca-phe.jpg', import.meta.url).href
const boothPhoto = new URL('../image/1000001739.jpg', import.meta.url).href
const memoryVideo = new URL('../image/lv_0_20260620105157.mp4', import.meta.url).href
const notebookMusic = new URL(
  '../music/andriig-memories-memorial-memory-music-568184.mp3',
  import.meta.url,
).href
const gameMusic = import.meta.env.OFFLINE_BOOK ? null : new URL(
  '../music/the_mountain-france-romance-375982.mp3',
  import.meta.url,
).href

export const story = {
  intro: {
    title: 'Người đẹp ơi,',
    subtitle: 'Anh có hứa là bảo vệ đồ án xong sẽ ra Huế rủ em đi chơi mà do thời gian gấp quá nên anh không đi được. Anh xin lỗi nha.',
    background: introPhoto,
    alt: 'Người đẹp cầm máy ảnh, ngồi trên ghế đá dưới tán cây',
  },
  firstMeet: {
    title: 'Hai ngày nữa anh về quê rồi.',
    body: 'Đợt này em cũng không về Đà Nẵng được nên hai anh em mình không kịp gặp nhau. Anh nghĩ mãi không biết tặng em cái gì, thôi thì anh làm cái này gửi em, coi như một món quà tinh thần nho nhỏ nha.',
    image: beachPhoto,
    imageAlt: 'Người đẹp đứng nhìn ra biển',
    position: '80% center',
  },
  gallery: {
    title: 'Anh mới để ý cái này nè.',
    intro: 'Nãy anh ngồi lựa hình để bỏ vô đây mới thấy hình như em chụp hình ở đâu cũng có một kiểu tạo dáng y chang nhau. Em coi thử anh nói đúng không.',
    moments: [
      {
        image: cafePhoto,
        alt: 'Người đẹp chống cằm bên ly cà phê',
        index: '01',
        caption: 'Tấm này thì chống cằm nè.',
      },
      {
        image: posePhoto,
        alt: 'Người đẹp mặc áo trắng, chống má bên mô hình lớn',
        index: '02',
        caption: 'Tấm này cũng vậy, được cái có đổi tay.',
      },
      {
        image: boothPhoto,
        alt: 'Hai người đeo kính trắng tạo dáng cùng nhau',
        index: '03',
        caption: 'Còn tấm này cho fan ké một góc nha.',
      },
    ],
  },
  listening: {
    title: '“Em về Đà Nẵng chưa?”',
    intro: 'Lâu lâu nghe em bảo sắp từ Huế về Đà Nẵng là anh lại rủ em đi chơi. Mà anh cũng hay ghê, cứ rủ em trước rồi mới ngồi nghĩ coi đi đâu.',
    quotes: [
      'Có mấy bữa hai đứa nghĩ hoài không biết đi đâu, xong rồi lại ra biển.',
      'Giờ mà hỏi anh mấy bữa đó nói chuyện gì thì chắc anh không nhớ hết đâu.',
      'Mà anh nhớ là bữa nào đi về cũng thấy vui.',
    ],
  },
  behindScenes: {
    title: 'Em còn nhớ bữa này không?',
    lines: [
      'Ban đầu anh tính bỏ mấy tấm hình vô thôi, mà lúc tìm hình anh thấy lại cái video này.',
      'Nhìn hai đứa cứ loay hoay đổi kiểu, anh ngồi coi một mình mà cũng mắc cười.',
    ],
    note: 'Nên thôi, cho em coi lại luôn.',
  },
  video: {
    chapter: 'Bữa hai đứa đi chụp hình',
    src: memoryVideo,
    poster: new URL('../image/khung-phim.jpg', import.meta.url).href,
    caption: 'Nhìn cũng ngầu đó chứ.',
  },
  letter: {
    chapter: 'Gửi người đẹp,',
    route: 'Từ Đà Nẵng gửi ra Huế',
    lines: [
      'Anh cảm ơn em vì khoảng thời gian vừa qua nha. Mấy bữa đi chơi với em, anh thích nhất là được ngồi nghe em kể chuyện. Nghe em hào hứng kể hôm đó đi học có gì vui, anh cũng thấy vui lây.',
      'Ở ngoài Huế, bữa nào có chuyện gì buồn mà muốn kể thì em cứ nhắn anh nha. Chuyện vui anh nghe được thì chuyện buồn anh cũng nghe được mà.',
      'À, còn chuyện này anh muốn nhắn cô điều dưỡng tương lai một chút nè. Anh biết em muốn học cho tốt, mà em cứ hay thức khuya rồi còn bỏ bữa nữa. Học thì cứ cố gắng, nhưng mà đừng cố quá sức nha.',
      'Bận mấy thì em cũng nhớ ăn đúng bữa nha. Tối học xong rồi thì nghỉ sớm một chút. Sau này em còn chăm sóc cho bao nhiêu người, giờ nhớ chăm sóc cho mình nữa đó.',
      'Anh mong là em sẽ luôn lạc quan, ngày nào cũng có chuyện vui để cười. Thấy người đẹp cười là fan vui rồi.',
    ],
    closing: 'fan gửi người đẹp',
  },
  music: {
    game: {
      src: gameMusic,
      label: 'Nhạc nền The Mountain',
    },
    notebook: {
      src: notebookMusic,
      label: 'Nhạc nền cuốn sổ',
    },
  },
}

export const preloadAssets = []
