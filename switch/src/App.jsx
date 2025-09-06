import { useState } from "react"

function app() {
  const [dark, setdark] = useState(false)

  function toggle() {
    setdark(!dark)
  }

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: dark ? "black" : "white",  
        color: dark ? "white" : "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1>{dark ? "dark theme" : "light theme"}</h1>
      <button onClick={toggle}>switch theme</button>
    </div>
  )
}

export default app
