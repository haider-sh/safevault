import { Outlet } from 'react-router-dom'
import './index.css'

function App() {
  return (
    <div className='flex w-full h-screen bg-(--color-bg) '>
      <Outlet />
    </div>
  )
}

export default App
