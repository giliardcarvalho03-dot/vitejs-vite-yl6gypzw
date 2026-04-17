// Componente que renderiza a lista de projetos
export default function Projetos() {
  const listaProjetos = [
    { id: 1, nome: "Portfólio Estático", link: "https://github.com/giliard" },
    { id: 2, nome: "Calculadora JS", link: "https://github.com/giliard" }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>
      <ul>
        {listaProjetos.map((proj) => (
          <li key={proj.id}>
            <strong>{proj.nome}</strong> - <a href={proj.link} target="_blank">Ver Código</a>
          </li>
        ))}
      </ul>
    </section>
  );
}