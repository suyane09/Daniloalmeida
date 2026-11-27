import './testimonials.css'

const stories = [
  [
    "Ana Claudia Rebelo",
    "Gostaria de agradecer por toda a dedicação, atenção e profissionalismo nos nossos treinos. Os resultados vão mt além dos benefícios físicos. Me sinto mais forte, disposta e motivada 💪. Obrigada por todo o incentivo, pela paciência e por me ajudar a superar meus limites. Seu trabalho faz toda a diferença 🙌🏋🏼‍♀️"
  ],
  [
    "Renata Valéria",
    "Treino com o Danilo, desde 2023 e posso afirmar com tranquilidade que essa foi uma das melhores decisões que tomei para a minha saúde e bem-estar. Mais do que prescrever exercícios, ele sabe adaptar cada treino à minha rotina, respeitando os meus limites, mas sempre me desafiando a ir além com segurança. A constância ao longo desses anos trouxe resultados reais, não apenas estéticos e de condicionamento, mas principalmente de disposição e qualidade de vida. Recomendo de olhos fechados para quem busca um profissional sério, atencioso e comprometido com a evolução de verdade."
  ],
  [
    "Pedro Gabriel",
    "Só tenho a agradecer ao Danilo pelo trabalho ótimo como personal. Ele não só monta treinos excelentes e que trazem resultado como também deixa tudo muito mais leve com o jeito dele. Por ser um cara super carismático e engraçado, a hora do treino fica muito mais tranquila, sem perder o ritmo. Faz toda a diferença ter um profissional de tamanha qualidade por perto."
  ],
  [
    "Jorge",
    "Para mim, as aulas com Danilo ajudam na reabilitação, para que alguns movimentos tornem-se mais facilmente executáveis."
  ],
  [
    "Rosane Almeida",
    "Excelente profissional, faz toda diferença nos meus treinos, passa segurança e confiança nas execuções.\nIniciei com muitas dores e medo de lesionar; com o passar do tempo e trabalho de fortalecimento, as dores foram diminuindo até zerar. Hoje estou super bem, graças a dedicação e paciência do Personal Danilo; obtive excelentes resultados com perda de peso, mesmo estando na menopausa, e continuo no processo de emagrecimento, substituindo gordura por massa magra.\nSó tenho que agradecer pelo profissionalismo, competência e paciência.\nNão fico sem o Personal Danilo."
  ]
]

const photoDescriptions = [
  'Selfie de Danilo com uma aluna em frente ao painel de onda.',
  'Danilo e um aluno de camiseta cinza no espelho da academia.',
  'Danilo com uma aluna fazendo sinal de positivo após o treino.',
  'Selfie na academia com um aluno usando a camisa do Brasil.',
  'Danilo e um aluno em frente ao espelho no salão de treino.'
]

export default function Testimonials() {
  return (
    <section className="sec student-stories" id="depoimentos" aria-labelledby="stories-title">
      <div className="wrap">
        <h2 className="h2" id="stories-title">Com a palavra, os alunos</h2>
        <div className="student-photos">
          {photoDescriptions.map((alt, i) => (
            <a key={alt} href={`/img/alunos-${i + 1}.webp`} aria-label={`Ampliar foto: ${alt}`}>
              <img src={`/img/alunos-${i + 1}.webp`} alt={alt} loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
        <div className="student-quotes">
          {stories.map(([name, story]) => (
            <figure key={name}>
              <blockquote>{story.split('\n').map(p => <p key={p}>{p}</p>)}</blockquote>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
