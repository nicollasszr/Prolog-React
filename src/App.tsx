import { useEffect } from "react"
import Character from "./components/character";
import Questions from "./components/Questions";
import { useCharacter } from "./CharacterContext";


function App() {

  useEffect( () => {
  const script = document.createElement("script")
  script.src = "https://unpkg.com/tau-prolog"
  script.async = true
  document.body.appendChild(script) 


  return () => {
    document.body.removeChild(script)
  }
}, []);

  const { isThinking } = useCharacter();

  return (
    <>
        <Character isThinking={isThinking} />
        <Questions />
    </>
  )
}

export default App
