import React, { useEffect, useState } from 'react'
const App = () => {
  const [theme, setTheme] = useState(false)
  const [bola, setBola] = useState("box")
    
  useEffect( ()=> {
    if (theme == true) {
      setBola("bola")
    }
    else {
      setBola("box")
    }
  }, [theme])

  return (
    <div className="container">
      <div className={`box ${bola}`}></div>
      <button onClick={() =>{
        setTheme(!theme)
      }}>Toggle</button>
    </div>
  )

}

export default App
