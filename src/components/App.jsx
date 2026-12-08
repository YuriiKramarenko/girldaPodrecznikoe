import { useState } from 'react'
import '../App.css'
import { ksiazki } from '../dane'
import Naglowek from '../components/Naglowek'
import KartaOgloszen from './KartaOgloszenia'
import FormularzOgloszenia from './FormularzOgloszenia'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [listaKsiazek, setListaKsiazek] = useState(ksiazki)

 return (
    <div className="bg-light min-vh-100">

        <Naglowek />

      <main className="container pb-5">

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {listaKsiazek.map(produkt => (
            <div className="col" key={produkt.id}>
              <KartaOgloszen {...produkt} />
            </div>
          ))}
        </div>

      </main>

      <FormularzOgloszenia />

    </div>
  )
}

export default App