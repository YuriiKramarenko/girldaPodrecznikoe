import { useState } from 'react'
import '../App.css'
import { ksiazki } from '../dane'
import KartaOgloszen from './KartaOgloszenia'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header className='text-center py-4 container'>
        <h1>Giełda książek</h1>
        <h2>Tanie ksiazki</h2>
        <ul>
          {ksiazki.map(produkt => {
            return(
                <li>
                  <KartaOgloszen tytul={produkt.tytul}  opis={produkt.opis}  />
                  
                </li>
            )
          })}
          </ul>
        {/* <KartaOgloszen dane={tablica}/> */}
      </header>
      
    </>
  )
}

export default App
