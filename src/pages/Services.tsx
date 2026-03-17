const serviceCategories = [
  {
    category: '汽车美容',
    icon: '✨',
    color: 'from-orange-400 to-orange-600',
    items: [
      { name: '全车镀晶', desc: '纳米镀晶涂层，长效防护车漆，持久光泽', price: '¥1500起' },
      { name: '全车贴膜', desc: '优质隐形车衣，防石击划痕，自修复功能', price: '¥3000起' },
      { name: '抛光打蜡', desc: '专业抛光去除氧化，深度清洁增亮', price: '¥300起' },
      { name: '内饰深度清洁', desc: '高温蒸汽杀菌，彻底清除污渍异味', price: '¥200起' },
    ],
  },
  {
    category: '维修保养',
    icon: '🔧',
    color: 'from-blue-400 to-blue-600',
    items: [
      { name: '常规保养', desc: '机油更换、滤芯清洁、底盘检测', price: '¥200起' },
      { name: '刹车系统', desc: '刹车片更换、刹车盘打磨、刹车油更换', price: '¥150起' },
      { name: '发动机维修', desc: '专业发动机诊断与修复', price: '面议' },
      { name: '变速箱保养', desc: '变速箱油更换、离合器检修', price: '¥300起' },
    ],
  },
  {
    category: '钣金喷漆',
    icon: '🎨',
    color: 'from-purple-400 to-purple-600',
    items: [
      { name: '局部喷漆', desc: '精准色彩匹配，无缝修复小面积损伤', price: '¥500起' },
      { name: '全车喷漆', desc: '专业烤漆房，高质量油漆，恢复出厂色彩', price: '¥8000起' },
      { name: '凹陷修复', desc: '无损修复技术，快速消除轻微凹陷', price: '¥200起' },
      { name: '碰撞修复', desc: '专业钣金工艺，还原车身结构', price: '面议' },
    ],
  },
  {
    category: '空调系统',
    icon: '❄️',
    color: 'from-cyan-400 to-cyan-600',
    items: [
      { name: '空调检测', desc: '全面检测制冷效果、管路、压缩机', price: '¥50起' },
      { name: '空调加氟', desc: '原厂冷媒，标准充注，恢复制冷', price: '¥150起' },
      { name: '空调清洗', desc: '蒸发箱深度清洗，消除异味细菌', price: '¥200起' },
      { name: '压缩机更换', desc: '原厂配件，专业安装，两年质保', price: '¥1500起' },
    ],
  },
]

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">主营业务</h1>
          <p className="text-gray-300 text-lg">
            专业全面的汽车服务，满足您爱车的各种需求
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {serviceCategories.map((cat) => (
            <div key={cat.category}>
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-12 h-12 bg-gradient-to-br ${cat.color} rounded-xl flex items-center justify-center text-2xl shadow-md`}>
                  {cat.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{cat.category}</h2>
                  <div className="h-1 w-12 bg-orange-500 rounded mt-1" />
                </div>
              </div>

              {/* Service Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5 group"
                  >
                    <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-orange-500 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{item.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-orange-500 font-bold">{item.price}</span>
                      <a
                        href="tel:13012677622"
                        className="text-xs text-gray-400 hover:text-orange-500 transition-colors"
                      >
                        咨询 →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">服务流程</h2>
            <p className="text-gray-500">标准化服务流程，让您放心省心</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: '预约咨询', desc: '电话或到店咨询，了解需求' },
              { step: '02', title: '车辆检查', desc: '专业检测，出具详细报告' },
              { step: '03', title: '施工服务', desc: '专业技师精心施工作业' },
              { step: '04', title: '完工交付', desc: '质检验车，满意后交付' },
            ].map((p, i) => (
              <div key={p.step} className="relative text-center">
                {i < 3 && (
                  <div className="hidden md:block absolute top-6 left-[60%] w-full h-0.5 bg-orange-200" />
                )}
                <div className="relative z-10 w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3 shadow-md shadow-orange-200">
                  {p.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{p.title}</h3>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 text-white py-14 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-3">立即预约服务</h2>
          <p className="text-orange-100 mb-6">专业团队随时为您服务，欢迎来电咨询</p>
          <a
            href="tel:13012677622"
            className="inline-block bg-white text-orange-500 font-bold px-10 py-3 rounded-full text-lg hover:bg-orange-50 transition-colors shadow-lg"
          >
            📞 130-1267-7622
          </a>
        </div>
      </section>
    </div>
  )
}
