const galleryItems = [
  { id: 1, title: '豪华车镀晶', category: '镀晶', bg: 'from-yellow-400 to-orange-500', emoji: '🚗' },
  { id: 2, title: '全车PPF贴膜', category: '贴膜', bg: 'from-blue-400 to-blue-600', emoji: '🏎️' },
  { id: 3, title: '内饰翻新', category: '内饰', bg: 'from-green-400 to-emerald-600', emoji: '🪑' },
  { id: 4, title: '车漆修复', category: '喷漆', bg: 'from-purple-400 to-purple-600', emoji: '🎨' },
  { id: 5, title: '改色贴膜', category: '贴膜', bg: 'from-pink-400 to-rose-600', emoji: '✨' },
  { id: 6, title: '发动机舱清洗', category: '保养', bg: 'from-cyan-400 to-cyan-600', emoji: '⚙️' },
  { id: 7, title: '轮毂翻新', category: '美容', bg: 'from-orange-400 to-red-500', emoji: '🔩' },
  { id: 8, title: '空调深度清洗', category: '空调', bg: 'from-teal-400 to-teal-600', emoji: '❄️' },
]

const categories = ['全部', '镀晶', '贴膜', '喷漆', '内饰', '保养', '空调', '美容']

export default function Gallery() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">精品展示</h1>
          <p className="text-gray-300 text-lg">每一件作品都是我们专业技艺的体现</p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat === '全部'
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${item.bg} aspect-square flex flex-col items-center justify-center`}>
                  <span className="text-6xl mb-3">{item.emoji}</span>
                  <div className="w-12 h-1 bg-white bg-opacity-30 rounded-full" />
                </div>
                <div className="bg-white p-4 border border-t-0 border-gray-100 rounded-b-2xl">
                  <span className="text-xs text-orange-500 font-medium bg-orange-50 px-2 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <h3 className="font-semibold text-gray-900 mt-2 group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 mt-12 text-sm">
            更多案例，欢迎来店参观或电话咨询
          </p>
        </div>
      </section>
    </div>
  )
}
