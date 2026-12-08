import { useState } from 'react'
import '../App.css'
import { ksiazki } from '../dane'
import Naglowek from '../components/Naglowek'
import KartaOgloszen from './KartaOgloszenia'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [count, setCount] = useState(0)

 return (
    <div className="bg-light min-vh-100">

        <Naglowek />

      <main className="container pb-5">

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {ksiazki.map(produkt => (
            <div className="col" key={produkt.id}>
              <KartaOgloszen {...produkt} />
            </div>
          ))}
        </div>

      </main>

    </div>
  )
}

export default App