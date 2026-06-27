import { defineConfig } from 'vitepress'

// Photarc — a self-paced photography curriculum.
// i18n: Vietnamese is the default locale at the root "/";
// English is reserved at "/en/" and will be added later.
// Every sidebar link must point to a real Markdown file —
// a broken link fails the build.
export default defineConfig({
  // Served at root "/" by default. For a GitHub Pages project site the deploy
  // workflow sets DOCS_BASE="/photarc/"; use "/" for a root domain.
  base: process.env.DOCS_BASE || '/',
  title: 'Photarc',
  description:
    'Giáo trình nhiếp ảnh miễn phí, tự học theo nhịp của bạn — từ chỗ chưa từng cầm máy đến tay máy nghiệp dư nâng cao. Học để hiểu, không phải học vẹt.',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['meta', { name: 'theme-color', content: '#3c6e9e' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Photarc — Học nhiếp ảnh từ con số 0' }],
  ],

  // Default (root) locale = Vietnamese. English is the second locale.
  locales: {
    root: {
      label: 'Tiếng Việt',
      lang: 'vi',
      themeConfig: {
        nav: navVi(),
        sidebar: sidebarVi(),
        outline: { level: [2, 3], label: 'Trên trang này' },
        docFooter: { prev: 'Trang trước', next: 'Trang sau' },
        editLink: {
          pattern: 'https://github.com/hong4rc/photarc/edit/main/docs/:path',
          text: 'Đề xuất chỉnh sửa trang này',
        },
        lastUpdatedText: 'Cập nhật lần cuối',
        langMenuLabel: 'Đổi ngôn ngữ',
        returnToTopLabel: 'Về đầu trang',
        sidebarMenuLabel: 'Mục lục',
        darkModeSwitchLabel: 'Giao diện',
        lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
        darkModeSwitchTitle: 'Chuyển sang giao diện tối',
        footer: {
          message: 'Viết ra để được hiểu. Phát hành theo giấy phép CC BY-SA 4.0.',
          copyright: 'Photarc — giáo trình nhiếp ảnh mở.',
        },
      },
    },

    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      themeConfig: {
        nav: [{ text: 'Home', link: '/en/' }],
        footer: {
          message: 'Built to be understood. Released under CC BY-SA 4.0.',
          copyright: 'Photarc — an open photography curriculum.',
        },
      },
    },
  },

  themeConfig: {
    // Shared config across all locales.
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/hong4rc/photarc' }],
  },
})

function navVi() {
  return [
    { text: 'Bắt đầu', link: '/start/' },
    { text: 'Nền tảng', link: '/foundations/' },
    { text: 'Thiết bị', link: '/gear/' },
    { text: 'Bố cục', link: '/composition/' },
    { text: 'Chụp ảnh', link: '/shooting/' },
    { text: 'Thể loại', link: '/genres/' },
    { text: 'Hậu kỳ', link: '/post-processing/' },
    { text: 'Luyện tập', link: '/practice/' },
    { text: 'Ví dụ', link: '/showcase/' },
    { text: 'Tra cứu', link: '/reference/glossary' },
  ]
}

// One shared sidebar for every section, so the learning path is always
// visible no matter which page you're on.
function sidebarVi() {
  const items = [
    {
      text: '0 · Bắt đầu',
      collapsed: false,
      items: [
        { text: 'Cách dùng tài liệu này', link: '/start/' },
        { text: 'Nhiếp ảnh là gì?', link: '/start/what-is-photography' },
        { text: 'Lộ trình học của bạn', link: '/start/roadmap' },
      ],
    },
    {
      text: '1 · Nền tảng',
      collapsed: false,
      items: [
        { text: 'Tổng quan', link: '/foundations/' },
        { text: 'Ánh sáng: nguyên liệu thô', link: '/foundations/light' },
        { text: 'Máy ảnh hoạt động thế nào', link: '/foundations/how-cameras-work' },
        { text: 'Tam giác phơi sáng', link: '/foundations/exposure-triangle' },
        { text: 'Khẩu độ', link: '/foundations/aperture' },
        { text: 'Tốc độ màn trập', link: '/foundations/shutter-speed' },
        { text: 'ISO & nhiễu', link: '/foundations/iso' },
        { text: 'Phơi sáng & đo sáng', link: '/foundations/exposure-and-metering' },
        { text: 'Lấy nét & độ sâu trường ảnh', link: '/foundations/focus-and-depth-of-field' },
        { text: 'Ống kính & tiêu cự', link: '/foundations/lenses-and-focal-length' },
        { text: 'Cân bằng trắng & màu sắc', link: '/foundations/white-balance-and-color' },
        { text: 'Đọc biểu đồ histogram', link: '/foundations/histograms' },
      ],
    },
    {
      text: '2 · Thiết bị',
      collapsed: true,
      items: [
        { text: 'Tổng quan', link: '/gear/' },
        { text: 'Các loại máy ảnh', link: '/gear/camera-types' },
        { text: 'Kích thước cảm biến & crop factor', link: '/gear/sensor-sizes' },
        { text: 'Chọn máy ảnh đầu tiên', link: '/gear/choosing-your-first-camera' },
        { text: 'Hướng dẫn mua ống kính', link: '/gear/lenses-buying-guide' },
        { text: 'Phụ kiện đáng mua', link: '/gear/accessories' },
        { text: 'RAW và JPEG', link: '/gear/raw-vs-jpeg' },
        { text: 'Bảo quản thiết bị', link: '/gear/caring-for-gear' },
      ],
    },
    {
      text: '3 · Bố cục & Ánh sáng',
      collapsed: true,
      items: [
        { text: 'Tổng quan', link: '/composition/' },
        { text: 'Học cách nhìn', link: '/composition/seeing-photographically' },
        { text: 'Nguyên tắc bố cục', link: '/composition/composition-fundamentals' },
        { text: 'Vượt ra ngoài quy tắc', link: '/composition/advanced-composition' },
        { text: 'Hiểu về ánh sáng', link: '/composition/understanding-light' },
        { text: 'Màu sắc trong nhiếp ảnh', link: '/composition/color' },
        { text: 'Tư duy đen trắng', link: '/composition/black-and-white' },
      ],
    },
    {
      text: '4 · Chụp ảnh',
      collapsed: true,
      items: [
        { text: 'Tổng quan', link: '/shooting/' },
        { text: 'Các chế độ máy (P/A/S/M)', link: '/shooting/camera-modes' },
        { text: 'Đo sáng thực hành', link: '/shooting/metering-in-practice' },
        { text: 'Lấy nét thực hành', link: '/shooting/autofocus' },
        { text: 'Độ nét & sự ổn định', link: '/shooting/sharpness-and-stability' },
        { text: 'Ra quyết định phơi sáng', link: '/shooting/exposure-decisions' },
        { text: 'Quy trình ngoài hiện trường', link: '/shooting/field-workflow' },
      ],
    },
    {
      text: '5 · Thể loại',
      collapsed: true,
      items: [
        { text: 'Tổng quan', link: '/genres/' },
        { text: 'Chân dung', link: '/genres/portrait' },
        { text: 'Phong cảnh', link: '/genres/landscape' },
        { text: 'Đường phố', link: '/genres/street' },
        { text: 'Macro & cận cảnh', link: '/genres/macro' },
        { text: 'Động vật hoang dã', link: '/genres/wildlife' },
        { text: 'Đêm & thiên văn', link: '/genres/night-and-astro' },
        { text: 'Kiến trúc', link: '/genres/architecture' },
        { text: 'Sản phẩm & tĩnh vật', link: '/genres/product-and-still-life' },
        { text: 'Thể thao & hành động', link: '/genres/sports-and-action' },
        { text: 'Du lịch', link: '/genres/travel' },
      ],
    },
    {
      text: '6 · Hậu kỳ',
      collapsed: true,
      items: [
        { text: 'Tổng quan', link: '/post-processing/' },
        { text: 'Quy trình & quản lý tệp', link: '/post-processing/workflow-and-file-management' },
        { text: 'Nguyên tắc chỉnh sửa', link: '/post-processing/editing-fundamentals' },
        { text: 'Xử lý file RAW', link: '/post-processing/raw-development' },
        { text: 'Color grading (chỉnh tông màu)', link: '/post-processing/color-grading' },
        { text: 'Retouch cơ bản', link: '/post-processing/retouching' },
        { text: 'Xuất file & chia sẻ', link: '/post-processing/exporting-and-sharing' },
      ],
    },
    {
      text: '7 · Luyện tập',
      collapsed: true,
      items: [
        { text: 'Tổng quan', link: '/practice/' },
        { text: 'Bài tập rèn kỹ năng', link: '/practice/exercises' },
        { text: 'Dự án dài hơi', link: '/practice/projects' },
        { text: 'Tự đánh giá tác phẩm', link: '/practice/critique' },
        { text: 'Lỗi thường gặp của người mới', link: '/practice/common-mistakes' },
      ],
    },
    {
      text: 'Tra cứu',
      collapsed: true,
      items: [
        { text: 'Thuật ngữ', link: '/reference/glossary' },
        { text: 'Bảng tra nhanh', link: '/reference/cheat-sheets' },
        { text: 'Tài nguyên mở rộng', link: '/reference/resources' },
        { text: 'Câu hỏi thường gặp', link: '/reference/faq' },
        { text: 'Nguồn ảnh & ghi công', link: '/reference/credits' },
      ],
    },
  ]

  // Same sidebar for all section paths.
  return {
    '/start/': items,
    '/foundations/': items,
    '/gear/': items,
    '/composition/': items,
    '/shooting/': items,
    '/genres/': items,
    '/post-processing/': items,
    '/practice/': items,
    '/showcase/': items,
    '/reference/': items,
  }
}
