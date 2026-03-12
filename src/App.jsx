import { useState } from "react"
const titles = [
  "10 abitudini mattutine che cambiano davvero la tua produttività",
  "Come l'intelligenza artificiale sta trasformando il lavoro creativo",
  "Il mistero delle città sotterranee dimenticate",
  "Perché sempre più persone scelgono di vivere senza social media",
  "5 innovazioni tecnologiche che cambieranno la vita nei prossimi 10 anni",
  "Viaggiare da soli: cosa si scopre davvero durante un viaggio in solitaria",
  "La psicologia dei colori nel marketing digitale",
  "Cosa succederebbe se internet sparisse per 24 ore"
]

function App() {

  const [newTitle, setNewTitle] = useState('')
  const [title, setTitle] = useState(titles)

  function handleTitle(e) {
    e.preventDefault()
    //console.log(e);
    //console.log(newTitle);
    setTitle([newTitle, ...title])
    //console.log(title);
    setNewTitle('')
  }

  function removeTitle(i) {
    const filteredTitles = title.filter((title, index) => index != i)
    console.log(filteredTitles);
    setTitle(filteredTitles)
  }

  return (
    <>
      <div className="form-list">

        <form onSubmit={ handleTitle }>
          <input type="text" value={ newTitle } onChange={ e => setNewTitle(e.target.value) } placeholder="type a title" />
          <button type="submit">send</button>
        </form>

        <ul className="article-list">
          {
            title.map((title, index) => (
              <li key={ index }>
                { title }
                <button onClick={() => removeTitle(index)}>🗑️</button>
              </li>
            ))
          }
        </ul>
      </div>
    </>
  )
}

export default App
