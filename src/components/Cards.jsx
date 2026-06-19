import Card from 'react-bootstrap/Card';
import './Cards.css';

const Cards = ({ posicao, nome, matriculas }) => {
  return (
    <Card  className="card h-100 shadow-sm" style={{ border: 'none' }}>
      <h5 className="text-success fw-bold">
        {posicao}º Lugar
      </h5>

      <h4 className="fs-5 my-2">
        {nome}
      </h4>

      <p className="text-muted mb-0">
        <strong>Matrículas:</strong> {matriculas}
      </p>
    </Card>
  );
};

export default Cards;

