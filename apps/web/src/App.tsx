import './App.css'
import { useEffect, useState } from 'react'

//service status type define
type ServiceStatus = 'checking' | 'online' | 'offline'

function App() {
  //service status state and effect
  const [serviceStatus, setServiceStatus] = useState<ServiceStatus>('checking')

  useEffect(() => {
    async function checkApi() {
      try {
        const apiBaseUrl =
          import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api/v1'

        const response = await fetch(`${apiBaseUrl}/health`)

        if (!response.ok) {
          throw new Error(`API health check failed`)
        }

        setServiceStatus(`online`)
      } catch {
        setServiceStatus(`offline`)
      }
    }

    void checkApi()
  }, [])

  let statusText = `正在检查 API`

  if (serviceStatus === `online`) {
    statusText = `API 服务正常`
  }

  if (serviceStatus === `offline`) {
    statusText = `API 服务不可用`
  }

  return (
    <>
      <header>
        <div>
          <h1>ClientFlow</h1>
          <p>管理客户、项目与团队协作</p>
        </div>
      </header>

      <main>
        <h2>服务状态</h2>
        <p>{statusText}</p>
      </main>

      <footer>
        <p>ClientFlow 全栈学习项目</p>
      </footer>
    </>
  )
}

export default App
