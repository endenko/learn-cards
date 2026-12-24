// LearnCards — study decks (content for flashcards)

export const DECKS = [
  {
    id: 'en-vi',
    name: 'Vocab EN ↔ VI',
    subtitle: 'Tiếng Anh ↔ tiếng Việt',
    emoji: '🔤',
    color: '#ff8fab',
    cards: [
      { front: 'Hello', back: 'Xin chào', hint: 'Là chào hỏi thông thường, giống “hi”.' },
      { front: 'Thank you', back: 'Cảm ơn', hint: 'Lời bày tỏ lòng biết ơn.' },
      { front: 'Where', back: 'Ở đâu', hint: 'Hỏi vị trí.' },
      { front: 'Beautiful', back: 'Đẹp', hint: 'Dùng để khen.' },
      { front: 'Learn', back: 'Học', hint: 'Nhận kiến thức.' },
      { front: 'Practice', back: 'Luyện tập', hint: 'Lặp lại để thành thạo.' },
      { front: 'Result', back: 'Kết quả', hint: 'Kết thúc một giai đoạn.' },
      { front: 'Application', back: 'Ứng dụng', hint: 'Phần mềm dùng để làm việc.' },
      { front: 'Information', back: 'Thông tin', hint: 'Dữ liệu hữu ích.' },
      { front: 'Community', back: 'Cộng đồng', hint: 'Nhóm người chung mục tiêu.' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend Basics',
    subtitle: 'Các khái niệm nền lập trình web',
    emoji: '🌐',
    color: '#67e8f9',
    cards: [
      { front: 'HTML', back: 'Ngôn ngữ khung (structure)', hint: 'Dùng để tạo cấu trúc nội dung.' },
      { front: 'CSS', back: 'Ngôn ngữ định kiểu', hint: 'Dùng để trang trí giao diện (color, layout).' },
      { front: 'JavaScript', back: 'Ngôn ngữ logic hành vi', hint: 'Dùng để tạo tương tác.' },
      { front: 'Flexbox', back: 'Layout một chiều', hint: 'Row hoặc column, không phải 2 trục cùng lúc.' },
      { front: 'Grid', back: 'Layout hai chiều', hint: 'Hàng và cột cùng lúc.' },
      { front: 'DOM', back: 'Cây cây tài liệu', hint: 'Cấu trúc HTML dưới dạng object.' },
      { front: 'Event', back: 'Sự kiện người dùng', hint: 'click, input, submit…' },
      { front: 'State', back: 'Tình trạng', hint: 'Dữ liệu biểu diễn current view.' },
      { front: 'Component', back: 'Thành phần tái sử dụng', hint: 'Khối UI có thể dùng lại.' },
      { front: 'API', back: 'Giao diện gọi dữ liệu', hint: 'JSON + HTTP request.' },
    ],
  },
  {
    id: 'math',
    name: 'Math Pocket',
    subtitle: 'Công thức toán nhanh để nhớ',
    emoji: '📐',
    color: '#ffd25e',
    cards: [
      { front: 'Pythagoras', back: 'a² + b² = c²', hint: 'Tam giác vuông: vuông/cạnh huyền.' },
      { front: 'Quadratic formula', back: 'x = (-b ± √Δ) / 2a, Δ = b² − 4ac', hint: 'Giải ax² + bx + c = 0.' },
      { front: 'Prime number', back: 'Số nguyên tố', hint: 'Chỉ chia hết cho 1 và chính nó.' },
      { front: 'Pi (π)', back: '≈ 3.14159', hint: 'Tỷ lệ chu vi / đường kính.' },
      { front: 'Percent change', back: '|(new − old) / old| × 100%', hint: 'Tỷ lệ phần trăm tăng/giảm.' },
      { front: 'Area of a circle', back: 'π r²', hint: 'Bức là so sánh với hình vuông lớn hơn.' },
      { front: 'Volume of a sphere', back: '(4/3) π r³', hint: 'Thể tích quả bóng.' },
      { front: 'The derivative', back: 'Tốc độ thay đổi tức thời', hint: 'Biến thiên theo từng điểm.' },
      { front: 'The integral', back: 'Gom góp (tổng số lượng)', hint: 'Đi ngược đạo hàm.' },
      { front: 'The mean', back: 'Tổng / số lượng', hint: 'Trung bình cộng.' },
    ],
  },
];

export function getDeck(id) {
  return DECKS.find((d) => d.id === id) || null;
}

export function getDeckByIndex(i) {
  return DECKS[i] || null;
}
