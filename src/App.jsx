import { useState } from 'react'
import Ballpit from './components/ui/Ballpit'

function App() {

  return (
    <>
   <div style={{position: 'relative', overflow: 'hidden', minHeight: '500px', maxHeight: '500px', width: '100%'}}>
  <Ballpit
    count={100}
    gravity={0.01}
    friction={0.9975}
    wallBounce={0.95}
    followCursor={false}
  />
</div>
code
    </>
  )
}

export default App
