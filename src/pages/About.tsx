const team = [
  { name: '滕老板', role: '创始人 / 首席技师', exp: '18年', emoji: '👨‍🔧' },
  { name: '李工', role: '钣金喷漆专家', exp: '12年', emoji: '🎨' },
  { name: '王技师', role: '汽车美容顾问', exp: '8年', emoji: '✨' },
  { name: '张师傅', role: '机修技师', exp: '10年', emoji: '🔧' },
]

const milestones = [
  { year: '2014', event: '腾达汽车美容服务中心正式创立，专注汽车美容服务' },
  { year: '2016', event: '引进先进镀晶技术，成为本地首批认证镀晶施工店' },
  { year: '2018', event: '扩大经营规模，增设维修保养、钣金喷漆业务' },
  { year: '2020', event: '荣获"市区优质汽车服务商"称号，服务客户突破3000人' },
  { year: '2022', event: '引进进口PPF贴膜设备，升级空调维修检测系统' },
  { year: '2024', event: '成立十周年，服务客户超过5000人，持续创新服务' },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">关于我们</h1>
          <p className="text-gray-300 text-lg">十年专注，匠心服务，始终如一</p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                我们的<span className="text-orange-500">使命</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                腾达汽车美容服务中心成立于2014年，由一位拥有丰富汽车行业经验的技师创立。我们深知车主对爱车的感情，因此始终以最专业的态度、最诚实的服务来回报每一位客户。
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                十年来，我们不断学习新技术、引进新设备，从最初专注汽车美容，逐步扩展到维修保养、钣金喷漆等综合服务领域，为广大车主提供"一站式"汽车服务体验。
              </p>
              <p className="text-gray-600 leading-relaxed">
                我们的目标是成为您最信赖的汽车服务伙伴，让您的每一次光临都满意而归。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🎯', title: '使命', desc: '为车主提供专业可靠的汽车服务' },
                { icon: '👁️', title: '愿景', desc: '成为本地最受信赖的汽车服务品牌' },
                { icon: '💎', title: '品质', desc: '正品配件，精工细作，不妥协' },
                { icon: '🤝', title: '诚信', desc: '透明报价，童叟无欺，信誉第一' },
              ].map((v) => (
                <div key={v.title} className="bg-gray-50 rounded-2xl p-5 text-center">
                  <div className="text-3xl mb-2">{v.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-1">{v.title}</h3>
                  <p className="text-gray-500 text-sm">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">发展历程</h2>
            <p className="text-gray-500">十年匠心，步步前行</p>
          </div>
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-5 items-start">
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-md ${
                    i === milestones.length - 1
                      ? 'bg-orange-500 text-white'
                      : 'bg-white border-2 border-orange-300 text-orange-500'
                  }`}>
                    {m.year.slice(2)}
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-0.5 h-8 bg-orange-200 mt-1" />
                  )}
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex-1 -mt-1">
                  <span className="text-orange-500 font-bold text-sm">{m.year}年</span>
                  <p className="text-gray-700 mt-1 text-sm leading-relaxed">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">我们的团队</h2>
            <p className="text-gray-500">专业技师，用心服务每一辆爱车</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="text-center bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-3xl mx-auto mb-3">
                  {member.emoji}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-orange-500 text-sm font-medium mb-1">{member.role}</p>
                <p className="text-gray-400 text-xs">从业经验：{member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
