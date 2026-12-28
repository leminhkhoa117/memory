// Mỗi cặp dùng chung hệ tọa độ 160 × 200. Cắt riêng từng món để kéo,
// rồi đặt lại đúng vị trí trên giấy khi ghép.
function piece(id, label, x, y, width, height, slot, tilt) {
  return { id, label, x, y, width, height, slot, tilt }
}

export const DIGITS = [
  {
    value: '0',
    clue: 'Một thứ lớn lên nhờ ánh sáng. Thứ kia mang ánh sáng đến.',
    parts: [
      piece('sprig', 'Cành lá', 0, 0, 98, 200, 0, 22),
      piece('lights', 'Dây đèn', 63, 0, 97, 200, 6, -28),
    ],
  },
  {
    value: '6',
    clue: 'Những khung hình bé xíu từng nằm cuộn tròn bên nhau.',
    parts: [
      piece('film', 'Dải phim', 10, 0, 118, 145, 5, 27),
      piece('reel', 'Cuộn phim', 14, 69, 126, 126, 2, -8),
    ],
  },
  {
    value: '0',
    clue: 'Một thứ ôm lấy đôi tai, thứ kia nối nó với máy nghe nhạc.',
    parts: [
      piece('headset', 'Tai nghe', 1, 0, 158, 128, 7, -20),
      piece('cable', 'Dây cắm tai nghe', 11, 87, 144, 112, 1, 32),
    ],
  },
  {
    value: '1',
    clue: 'Viết kín mấy tờ giấy rồi, làm sao giữ chúng lại với nhau?',
    parts: [
      piece('clip', 'Kẹp giấy', 25, 0, 82, 82, 3, -72),
      piece('pencil', 'Bút chì', 80, 6, 32, 191, 4, 34),
    ],
  },
]

export const ANSWER = DIGITS.map(({ value }) => value)
export const BIRTHDAY = `${ANSWER.slice(0, 2).join('')}/${ANSWER.slice(2).join('')}`
