export interface Projeto {
  title: string
  description: string
  href?: string
  animation: 'tree' | 'contact' | 'summer' | 'cards' | 'virtual-r'
}

const projetos: Projeto[] = [
  {
    title: 'iClean',
    description:
      'Plataforma de conscientização ambiental gamificada onde é possível registrar ações beneficentes ao meio ambiente e ganhar pontos, contando com integração de IA para validar a veracidade de cada ação por meio de foto comprobatória.',
    href: 'https://i-clean-three.vercel.app/login',
    animation: 'tree',
  },
  {
    title: 'Gerenciador de contatos',
    description:
      'Sistema web desenvolvido para facilitar o gerenciamento de contatos telefônicos, oferecendo uma interface intuitiva e funcional para cadastro, edição e organização de informações. ',
    href: 'https://gerenciador-de-contatos-tau.vercel.app/',
    animation: 'contact',
  },
  {
    title: 'Plataforma meteorológica',
    description:
      'Aplicação web que exibe a previsão do tempo para uma localização específica. Desenvolvido com HTML, CSS e JavaScript, utiliza uma API para obter dados meteorológicos.',
    href: 'https://weather-project-inky-two.vercel.app/',
    animation: 'summer',
  },
  {
    title: 'Jokes card',
    description:
      'Este é um projeto que apresenta um sistema interativo de cartas que exibem piadas e suas respostas. Ao clicar nas cartas, elas giram, revelando a piada ou a resposta no verso.',
    href: 'https://jokes-card.vercel.app/',
    animation: 'cards',
  },
  {
    title: 'Virtual-R',
    description:
      'Site desenvolvido com React e Tailwind CSS. Projetado para ser visualmente atraente e funcional em diversos dispositivos e tamanhos de tela.',
    href: 'https://virtualr-blond.vercel.app/#',
    animation: 'virtual-r',
  },
]

export default projetos
