import { useState } from 'react'
import {useMiniApp, useInitData} from '@tma.js/sdk-react'
import './App.css'

function App() {
  const miniApp = useMiniApp();
  const initData = useInitData();

  const [userData, setUserData] = useState({
    id: initData?.user?.id,
    level: "B2",
    temperature: 7
  })

  return (
    <>
      <section className='wrapper'>

      </section>
    </>
  )
}

export default App
