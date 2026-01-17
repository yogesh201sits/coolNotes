import Background from "./Components/background"
import ForeGround from "./Components/foreground"

function App() {
  return (
    <>
      <div className="relative w-full h-screen bg-zinc-800">
        <Background/>
        <ForeGround/>
      </div>
    </>
  )
}

export default App
