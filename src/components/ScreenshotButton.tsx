import { useState } from 'react'
import html2canvas from 'html2canvas'
import { useLocation } from 'react-router-dom'

const pageNames: Record<string, string> = {
  '/': '首页',
  '/services': '主营业务',
  '/gallery': '精品展示',
  '/about': '关于我们',
  '/contact': '联系我们',
}

type Status = 'idle' | 'loading' | 'done' | 'error'

export default function ScreenshotButton() {
  const [status, setStatus] = useState<Status>('idle')
  const location = useLocation()

  const handleScreenshot = async () => {
    if (status === 'loading') return
    setStatus('loading')

    try {
      const canvas = await html2canvas(document.body, {
        useCORS: true,
        allowTaint: true,
        scale: window.devicePixelRatio || 1,
        scrollX: 0,
        scrollY: 0,
        width: window.innerWidth,
        height: document.body.scrollHeight,
        windowWidth: window.innerWidth,
        windowHeight: document.body.scrollHeight,
      })

      const link = document.createElement('a')
      const pageName = pageNames[location.pathname] ?? 'page'
      link.download = `腾达汽车_${pageName}_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()

      setStatus('done')
      setTimeout(() => setStatus('idle'), 2000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 2000)
    }
  }

  const icons = {
    idle: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    loading: (
      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
    ),
    done: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
  }

  const labels = {
    idle: '截图',
    loading: '截图中…',
    done: '已保存',
    error: '失败',
  }

  const colorMap = {
    idle: 'bg-gray-800 hover:bg-gray-700 text-white',
    loading: 'bg-gray-700 text-white cursor-wait',
    done: 'bg-green-600 text-white',
    error: 'bg-red-600 text-white',
  }

  return (
    <button
      onClick={handleScreenshot}
      title="截图当前页面"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full shadow-lg text-sm font-medium transition-all duration-200 select-none ${colorMap[status]}`}
    >
      {icons[status]}
      <span>{labels[status]}</span>
    </button>
  )
}
