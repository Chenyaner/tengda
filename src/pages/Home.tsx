import { Link } from 'react-router-dom'

const features = [
  {
    icon: '🚗',
    title: '汽车美容',
    desc: '专业镀晶、贴膜、抛光打蜡，让爱车持久亮丽',
  },
  {
    icon: '🔧',
    title: '维修保养',
    desc: '经验丰富的技师团队，原厂配件，专业高效',
  },
  {
    icon: '🛡️',
    title: '钣金喷漆',
    desc: '精准还原原车色彩，消除划痕碰撞痕迹',
  },
  {
    icon: '❄️',
    title: '空调维修',
    desc: '全系列汽车空调检测、清洗、加氟维修',
  },
]

const stats = [
  { value: '30+', label: '年专业经验' },
  { value: '5000+', label: '服务客户' },
  { value: '98%', label: '客户满意度' },
  { value: '24h', label: '紧急救援' },
]

const testimonials = [
  {
    name: '张先生',
    car: '宝马 3系',
    content: '师傅手艺非常好，贴膜贴得很仔细，没有气泡，价格也公道，下次还来！',
    rating: 5,
  },
  {
    name: '李女士',
    car: '奥迪 A4L',
    content: '做了全车镀晶，效果超出预期，车身光泽度提升了很多，强烈推荐！',
    rating: 5,
  },
  {
    name: '王师傅',
    car: '大众 帕萨特',
    content: '来这里做保养已经三年了，专业靠谱，每次都很满意，值得信赖！',
    rating: 5,
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-gray-900 text-white overflow-hidden"
        style={{ minHeight: '560px' }}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-orange-900 opacity-90" />
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500 rounded-full opacity-10 translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500 bg-opacity-20 border border-orange-500 border-opacity-40 rounded-full px-4 py-1.5 text-orange-300 text-sm mb-6">
            <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
            专业 · 诚信 · 高效
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            腾达汽车美容<br />
            <span className="text-orange-400">服务中心</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed">
            十年专注汽车美容与维修保养，为您的爱车提供全方位、高品质的专业服务。
            让每一辆车都焕发光彩，让每一位车主都放心满意。
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:13012677622"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-colors shadow-lg shadow-orange-500/25"
            >
              📞 立即预约 13012677622
            </a>
            <Link
              to="/services"
              className="border border-white border-opacity-40 hover:border-opacity-70 text-white px-8 py-3 rounded-full font-semibold text-lg transition-colors backdrop-blur-sm"
            >
              查看服务项目
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl font-bold">{s.value}</div>
                <div className="text-orange-100 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">我们的核心服务</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              专业团队 · 正品配件 · 透明报价 · 全程保障
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center group"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors">
                  {f.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              查看全部服务
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* About Brief */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                关于<span className="text-orange-500">腾达</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                腾达汽车美容服务中心成立于2014年，坐落于市区核心地段，是一家集汽车美容、保养维修、钣金喷漆、装饰改装于一体的综合性汽车服务机构。
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                我们拥有专业的技术团队和先进的服务设备，秉承"专业、诚信、高效"的服务理念，为广大车主提供高品质、高性价比的汽车服务。多年来赢得了众多客户的信赖与好评。
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  '经验丰富的专业技师团队',
                  '使用正品原装配件，品质保障',
                  '透明报价，无隐形消费',
                  '提供完工后90天质量保证',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors"
              >
                了解更多
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl p-1 shadow-xl">
                <div className="bg-gray-900 rounded-3xl p-10 text-white text-center">
                  <div className="text-6xl mb-4">🏆</div>
                  <h3 className="text-2xl font-bold mb-2">十年匠心</h3>
                  <p className="text-gray-400">专注汽车服务品质</p>
                  <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-gray-800 rounded-xl p-4">
                      <div className="text-orange-400 font-bold text-2xl">50+</div>
                      <div className="text-gray-400">服务项目</div>
                    </div>
                    <div className="bg-gray-800 rounded-xl p-4">
                      <div className="text-orange-400 font-bold text-2xl">20+</div>
                      <div className="text-gray-400">专业技师</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">客户好评</h2>
            <p className="text-gray-500">听听已服务客户的真实反馈</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.car}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            让您的爱车焕然一新
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            现在预约享受专属优惠，专业团队为您服务
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:13012677622"
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-lg transition-colors"
            >
              📞 130-1267-7622
            </a>
            <Link
              to="/contact"
              className="border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white px-10 py-4 rounded-full font-bold text-lg transition-colors"
            >
              在线留言
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
