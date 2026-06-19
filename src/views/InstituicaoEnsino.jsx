import { useState, useEffect } from "react";
import { Container, Table } from "react-bootstrap";
import dadosDoJson from '../components/data/top3.json';

const InstituicaoEnsino = () => {
  let [instituicoesEnsino, setInstituicoesEnsino] = useState(() => {
    const dadosSalvos = localStorage.getItem("dados_censo_v2");
    
    if (dadosSalvos) {
      return JSON.parse(dadosSalvos);
    } else {
      localStorage.setItem("dados_censo_v2", JSON.stringify(dadosDoJson));
      return dadosDoJson;
    }
  });

  useEffect(() => {
    localStorage.setItem('dados_censo_v2', JSON.stringify(instituicoesEnsino));
  }, [instituicoesEnsino]);

  return (
    <Container className="mt-4">
      <h3 className="mb-4" style={{color:'blue',marginLeft: '35%'}}>Instituições de Ensino</h3>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Posição</th>
            <th>Código</th>
            <th>Nome</th>
            <th>Quantidade de Matricula</th>
            <th>Município</th>
          </tr>
        </thead>
        <tbody>
          {instituicoesEnsino.map((instituicao, i) => {
            return (
              <tr key={i}>
                <td>{i + 1}° lugar</td> 
                
               
                
                <td>{instituicao.CO_ENTIDADE || "Sem código"}</td>
                <td>{instituicao.NO_ENTIDADE || "Sem nome"}</td>
                <td>{instituicao.QT_MAT_BAS  || 0}</td>
                <td>{instituicao.NO_MUNICIPIO || "Sem município"}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </Container>
  );
};

export default InstituicaoEnsino;