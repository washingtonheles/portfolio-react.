export default function Projetos() {
  const projetos = [
    { nome: "Portfólio", descricao: "Projeto em React" },
    { nome: "Site Responsivo", descricao: "Projeto com HTML/CSS" },
  ];

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>
      {projetos.map((p, index) => (
        <div key={index}>
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
        </div>
      ))}
    </section>
  );
}