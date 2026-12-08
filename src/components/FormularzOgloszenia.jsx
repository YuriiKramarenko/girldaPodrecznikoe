import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react';

function FormularzOgloszenia() {

    const {title, setTitle} = useState("");

    function onTitleChange(event){
       setTitle = (event.target.value);
    }

  return (
<form className="card shadow-sm mb-4 mx-auto" style={{ maxWidth: '600px' }}>
  <div className="card-header">
    <h2 className="h5 mb-0">Dodaj ogłoszenie</h2>
  </div>

  <div className="card-body row g-3">
    <div className="col-12">
      <label htmlFor="tytul" className="form-label">Tytuł</label>
      <input type="text" id="tytul" className="form-control" value={title} onChange={onTitleChange}/>
    </div>

    <div className="col-md-6">
      <label htmlFor="przedmiot" className="form-label">Przedmiot</label>
      <select id="przedmiot" className="form-select">
        <option value="">Wybierz...</option>
        <option value="Matematyka">Matematyka</option>
        <option value="Język polski">Język polski</option>
        <option value="Biologia">Biologia</option>
        <option value="Historia">Historia</option>
        <option value="Fizyka">Fizyka</option>
      </select>
    </div>

    <div className="col-md-6">
      <label htmlFor="stan" className="form-label">Stan</label>
      <select id="stan" className="form-select">
        <option value="">Wybierz...</option>
        <option value="Bardzo dobry">Bardzo dobry</option>
        <option value="Dobry">Dobry</option>
        <option value="Dostateczny">Dostateczny</option>
      </select>
    </div>

    <div className="col-md-6">
      <label htmlFor="klasa" className="form-label">Klasa</label>
      <input type="number" id="klasa" min="1" max="5" className="form-control" />
    </div>

    <div className="col-md-6">
      <label htmlFor="cena" className="form-label">Cena (zł)</label>
      <input type="number" id="cena" min="0" className="form-control" />
    </div>

    <div className="col-12">
      <label htmlFor="opis" className="form-label">Opis</label>
      <input type="text" id="opis" className="form-control" />
    </div>

    <div className="col-12">
      <div className="form-check">
        <input type="checkbox" id="sprzedane" className="form-check-input" />
        <label htmlFor="sprzedane" className="form-check-label">Sprzedane</label>
      </div>
    </div>

    <div className="col-12">
      <button type="submit" className="btn btn-primary w-100">Dodaj</button>
    </div>
  </div>
</form>
  )
}

export default FormularzOgloszenia