// src/views/Home.jsx
import { Col, Container, Row } from 'react-bootstrap';
import Carrossel from '../components/Carrossel';
import Cards from '../components/Cards'; 
import './Home.css';
import top3 from '../components/data/top3.json'; 

const Ranking = () => {
  // Garante que o top3 existe antes de dar o slice
  const dadosTopTres = top3.slice(0, 3);

  return (
    <Row className="g-5">
      {dadosTopTres.map((item, index) => (
        // Mudamos a key para CO_ENTIDADE, que é um ID numérico e único por escola
        <Col key={item.CO_ENTIDADE} md={4} style={{ marginBottom: '50px' }}>
          <Cards 
            posicao={index + 1}
            nome={item.NO_ENTIDADE}
            matriculas={item.QT_MAT_BAS}
          />
        </Col>
      ))}
    </Row>
  );
};
const Home = () => {
  const itens = [
    {
      imgSrc: 'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1172&auto=format&fit=crop',
      legenda: 'Criança estudando feliz na escola.',
      titulo: 'Estudo no IFPB desde cedo!',
      descricao: 'Aluno estudando no IFPB e adorando aulas de Algoritmos.',
    },
    {
      imgSrc: 'https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?q=80&w=1172&auto=format&fit=crop',
      legenda: 'Crianças sendo mais felizes na escola.',
      titulo: 'Faça atividades físicas na Escola',
      descricao: 'Turma com boa saúde.',
    },
  ];

  return (
    <main className="py-5">
      <Container>
        {/* 1. Renderiza o Carrossel */}
        <Carrossel itensCarrossel={itens} />

        {/* Título do Ranking */}
        <h2 className="text-center my-5">🏆 Ranking de Matrículas</h2>

        {/* 2. Renderiza o Ranking com os 3 Cards mapeados do JSON */}
        <Ranking />
      </Container>
    </main>
  );
};

export default Home;
// REMOVIDO O CÓDIGO DUPLICADO DE CARDS QUE ESTAVA AQUI EMBAIXO
