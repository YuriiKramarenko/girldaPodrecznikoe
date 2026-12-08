import 'bootstrap/dist/css/bootstrap.min.css'

function KartaOgloszen({ tytul, przedmiot, klasa, cena, stan, opis, sprzedane }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="badge text-bg-primary">{przedmiot}</span>
        <small className="text-muted">Klasa {klasa}</small>
      </div>

      <div className="card-body">
        <h5 className="card-title">{tytul}</h5>
        <h6 className="card-subtitle mb-3 text-muted">Stan: {stan}</h6>
        <p className="card-text">{opis}</p>
      </div>

      <div className="card-footer d-flex justify-content-between align-items-center">
        <span className="fs-4 fw-bold text-success">{cena} zł</span>
        <span className={`badge ${sprzedane ? 'text-bg-danger' : 'text-bg-success'}`}>
          {sprzedane ? 'Sprzedane' : 'Dostępne'}
        </span>
      </div>
    </div>
  )
}

export default KartaOgloszen