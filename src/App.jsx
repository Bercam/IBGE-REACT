import { useEffect, useState } from 'react';
import styles from './App.module.css';

const API_ESTADOS = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome';

export default function App() {
  const [estados, setEstados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarEstados() {
      try {
        const resposta = await fetch(API_ESTADOS);
        if (!resposta.ok) {
          throw new Error(`Erro HTTP ${resposta.status}`);
        }
        const dados = await resposta.json();
        setEstados(dados);
      } catch (e) {
        setErro('Não foi possível carregar os estados. Verifique sua conexão e tente novamente.');
        console.error(e);
      } finally {
        setCarregando(false);
      }
    }

    carregarEstados();
  }, []);

  return (
    <div className={styles.conteudo}>
      <header className={styles.cabecalho}>
        <h1 className={styles.titulo}>Estados do Brasil</h1>
        <p className={styles.subtitulo}>React + API de Localidades do IBGE</p>
      </header>

      {carregando && <p className={styles.status}>Carregando estados...</p>}
      {erro && <p className={styles.erro}>{erro}</p>}

      {!carregando && !erro && (
        <>
          <p className={styles.status}>{estados.length} estados encontrados.</p>
          <ul className={styles.lista}>
            {estados.map((estado) => (
              <li key={estado.id} className={styles.estado}>
                <span className={styles.sigla}>{estado.sigla}</span>
                <span className={styles.nome}>{estado.nome}</span>
                <span className={styles.regiao}>{estado.regiao.nome}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
