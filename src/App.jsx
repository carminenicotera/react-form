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



  return (
    <>
      <ul className="aricle-list">
        {
          titles.map((title, index) => (
            <li key={index}>
              {title}
            </li>
          ))
        }
      </ul>
    </>
  )
}

export default App
