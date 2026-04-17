// 1. Dados dos projetos
const meusProjetos = [
  { 
    id: 1, 
    nome: "Portfólio Estático", 
    link: "https://github.com/giliard-bezerra" // Troque pelo link do seu repo depois
  },
  { 
    id: 2, 
    nome: "Calculadora JS", 
    link: "https://github.com/giliard-bezerra" 
  }
];

// 2. Componente de Projetos
function SecaoProjetos() {
  return (
    <section>
      <h2>Meus Projetos</h2>
      <ul>
        {meusProjetos.map((proj) => (
          <li key={proj.id} style={{ marginBottom: '10px' }}>
            <strong>{proj.nome}</strong> - 
            <a href={proj.link} target="_blank" rel="noreferrer"> Ver Código</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// 3. Componente de Cabeçalho
function Header() {
  return (
    <header style={{ borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
      <h1>Giliard Bezerra de Carvalho</h1>
      <p>Sistemas para Internet | Landri Sales - PI</p>
    </header>
  );
}

// Componente Principal
export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <Header />
      <SecaoProjetos />
    </div>
  );
}