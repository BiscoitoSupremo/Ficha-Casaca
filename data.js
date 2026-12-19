window.LUPIN = {

  /* Atributos (todos começam em 1; criação: 10 pontos, máx. 4; em jogo, máx. 5) */
  ATTRS: [
    { k: 'FOR', n: 'Força',        d: 'Imobilizar, arrombar, carregar, aguentar esforço bruto.' },
    { k: 'DES', n: 'Destreza',     d: 'Mira, furtividade, direção, reflexos, sutileza manual.' },
    { k: 'CON', n: 'Constituição', d: 'Saúde, vigília, resistência a dor e estresse físico.' },
    { k: 'PER', n: 'Percepção',    d: 'Notar detalhes, ler cenas, sentir que algo está errado.' },
    { k: 'INT', n: 'Intelecto',    d: 'Lógica, memória, técnica, raciocínio abstrato.' },
    { k: 'CAR', n: 'Carisma',      d: 'Persuadir, intimidar, liderar, impor presença.' }
  ],
  CRIACAO: { pontos: 10, base: 6, teto: 4, tetoJogo: 5, px: 10 },

  /* Custo em PX de cada marco (20% a 100%). Em outra Área o custo dobra. */
  CUSTO: [3, 5, 8, 12, 17],
  PCT: [20, 40, 60, 80, 100],

  /* Dificuldades */
  DIFS: [
    { v: 6,  n: 'Rotina' },
    { v: 9,  n: 'Padrão' },
    { v: 12, n: 'Difícil' },
    { v: 15, n: 'Extrema' },
    { v: 18, n: 'Lendária' }
  ],

  /* Cargos: Autoridade = nº do cargo; Recursos = reserva; mer = Méritos exigidos */
  CARGOS: [
    null,
    { n: 1, nome: 'Agente',    deic: 'Investigador',        fbi: 'Special Agent',                     aut: 1, rec: 2, mer: 0 },
    { n: 2, nome: 'Sênior',    deic: 'Investigador Sênior', fbi: 'Senior Special Agent',              aut: 2, rec: 3, mer: 3 },
    { n: 3, nome: 'Inspetor',  deic: 'Inspetor de Polícia', fbi: 'Supervisory Special Agent',         aut: 3, rec: 4, mer: 7 },
    { n: 4, nome: 'Adjunto',   deic: 'Delegado-Adjunto',    fbi: 'Assistant Special Agent in Charge', aut: 4, rec: 5, mer: 12 },
    { n: 5, nome: 'Chefe',     deic: 'Delegado Titular',    fbi: 'Special Agent in Charge',           aut: 5, rec: 6, mer: 18 }
  ],
  MERITOS: [
    ['Fechar um caso', 1], ['Salvar civis em risco', 1], ['Relatório impecável', 1],
    ['Expor corrupção com provas', 2], ['Abusar de autoridade', -1],
    ['Mentir em juízo', -2], ['Esconder prova', -2]
  ],

  /* Credibilidade (0 a 10) */
  CRED: [
    { min: 0, max: 2,  n: 'Suspeito',   mod: -2, d: 'Investigação interna a caminho. −2 em testes sociais com instituições.' },
    { min: 3, max: 4,  n: 'Abalado',    mod: -1, d: 'A chefia hesita. −1 em testes sociais com instituições.' },
    { min: 5, max: 6,  n: 'Estável',    mod: 0,  d: 'Sem modificadores.' },
    { min: 7, max: 8,  n: 'Respeitado', mod: 1,  d: '+1 em testes sociais com instituições e imprensa.' },
    { min: 9, max: 10, n: 'Referência', mod: 2,  d: '+2 nos mesmos testes. Portas se abrem sem pedir.' }
  ],

  /* Equipamento. disp: Comum (0) · Requisitado (1 Recurso) · Especial (2 Recursos, Cargo 3+) */
  DISP: { 'Comum': 0, 'Requisitado': 1, 'Especial': 2 },
  EQUIP: [
    { id: 'pistola',  nome: 'Pistola ou revólver',      disp: 'Comum',       tipo: 'arma', dano: 3, skill: 'forca-tatica.0', attr: 'DES', efeito: 'Dano 3. Curto e médio alcance. Padrão da força-tarefa.' },
    { id: 'cassete',  nome: 'Cassetete ou faca',        disp: 'Comum',       tipo: 'arma', dano: 2, skill: 'forca-tatica.1', attr: 'FOR', efeito: 'Dano 2, corpo a corpo. A faca é letal.' },
    { id: 'escopeta', nome: 'Escopeta',                 disp: 'Requisitado', tipo: 'arma', dano: 4, skill: 'forca-tatica.0', attr: 'DES', efeito: 'Dano 4. Curto alcance. Barulhenta e imprecisa à distância.' },
    { id: 'rifle',    nome: 'Rifle tático',             disp: 'Requisitado', tipo: 'arma', dano: 5, skill: 'forca-tatica.0', attr: 'DES', efeito: 'Dano 5. Médio e longo alcance. Exige preparo.' },
    { id: 'colete1',  nome: 'Colete leve',              disp: 'Comum',       tipo: 'prot', red: 1, efeito: 'Reduz 1 de dano.' },
    { id: 'colete2',  nome: 'Colete tático',            disp: 'Requisitado', tipo: 'prot', red: 2, efeito: 'Reduz 2 de dano. Volumoso.' },
    { id: 'radio',    nome: 'Rádio de ponto',           disp: 'Comum',       tipo: 'tool', efeito: '+1 em testes de coordenação entre agentes.' },
    { id: 'celular',  nome: 'Celular ou pager',         disp: 'Comum',       tipo: 'tool', efeito: 'Contato rápido. Pode ser rastreado.' },
    { id: 'maleta',   nome: 'Maleta forense',           disp: 'Comum',       tipo: 'tool', efeito: '+1 em Coleta de Vestígios e Cena de Crime.' },
    { id: 'labmovel', nome: 'Laboratório móvel',        disp: 'Especial',    tipo: 'tool', efeito: 'Análises de campo em horas. Requer Forense.' },
    { id: 'notebook', nome: 'Notebook com modem',       disp: 'Comum',       tipo: 'tool', efeito: '+1 em Informática. Precisa de linha telefônica.' },
    { id: 'escuta',   nome: 'Escuta ambiental',         disp: 'Requisitado', tipo: 'tool', efeito: '+2 em Vigilância Eletrônica. Exige mandado ou custa Credibilidade.' },
    { id: 'camera',   nome: 'Câmera 35 mm ou filmadora',disp: 'Comum',       tipo: 'tool', efeito: 'Registra a cena e dá +1 ao apresentar prova.' },
    { id: 'binoculo', nome: 'Binóculos e lente longa',  disp: 'Comum',       tipo: 'tool', efeito: '+1 em Campana e vigilância à distância.' },
    { id: 'detector', nome: 'Detector de metais',       disp: 'Requisitado', tipo: 'tool', efeito: '+2 para achar objetos metálicos escondidos.' },
    { id: 'disfarce', nome: 'Kit de disfarce',          disp: 'Requisitado', tipo: 'tool', efeito: '+1 em Disfarce Físico e Identidade de Cobertura.' },
    { id: 'viatura',  nome: 'Viatura descaracterizada', disp: 'Comum',       tipo: 'tool', efeito: 'Seguimento veicular sem ser notado.' },
    { id: 'heli',     nome: 'Helicóptero de apoio',     disp: 'Especial',    tipo: 'tool', efeito: 'Cobertura aérea de uma operação por uma cena.' }
  ],

  /* As 7 Áreas, 28 Campos e 140 marcos (gerado a partir do livro de regras) */
  AREAS: [
 {
  "key": "forca-tatica",
  "no": 1,
  "nome": "Força Tática",
  "desc": "Operações de alto risco, combate, captura e contenção. Quem entra primeiro, protege os outros e sabe quando não atirar.",
  "nucleo": "Armas de Fogo (usa armas padrão sem penalidade) · Condicionamento (+1 em testes de resistência física e de fuga a pé).",
  "campos": [
   {
    "nome": "Armas e Tiro",
    "attr": "DES",
    "resumo": "Mira, cadência e controle sob fogo.",
    "marcos": [
     {
      "nome": "Tiro de Precisão",
      "efeito": "Se passar uma ação inteira mirando antes de atirar, ignora a penalidade de −2 de cobertura leve naquele tiro. Sem limite de usos."
     },
     {
      "nome": "Tiro Rápido sob Pressão",
      "efeito": "Ao sacar a arma e atirar na mesma ação, a penalidade cai de −3 para −1. Sem limite de usos."
     },
     {
      "nome": "Fogo de Supressão",
      "efeito": "Gaste uma ação e 1 carregador: alvos em campo aberto à vista sofrem −2 em todos os testes até o início do seu próximo turno. Não causa dano."
     },
     {
      "nome": "Atirador Designado",
      "efeito": "Com rifle e uma ação de preparo, o primeiro tiro à longa distância causa +2 de dano. Cada preparo vale para 1 tiro."
     },
     {
      "nome": "Tiro Impossível",
      "efeito": "Uma vez por operação, reduza em um nível (−3) a Dificuldade de um tiro, declarando antes de rolar."
     }
    ]
   },
   {
    "nome": "Combate e Captura",
    "attr": "FOR",
    "resumo": "Corpo a corpo e contenção de alvos.",
    "marcos": [
     {
      "nome": "Imobilização",
      "efeito": "Ação: Disputa de FOR + Campo contra FOR ou DES do alvo (o que for maior; se ele tiver Campo na ação, soma o Nível). Sucesso: o alvo fica Contido (Cap. 13B). Para se soltar, ele precisa vencer uma nova Disputa como ação principal. Empate favorece quem se defende."
     },
     {
      "nome": "Defesa Pessoal",
      "efeito": "+1 de Defesa contra ataques corpo a corpo. Uma vez por cena, quando um inimigo erra um ataque corpo a corpo contra você por 4 ou mais, faça uma Imobilização contra ele como reação, sem gastar a ação principal."
     },
     {
      "nome": "Força Bruta",
      "efeito": "+2 em testes de FOR de esforço bruto (arrombar, erguer, quebrar, atravessar obstáculo). Arrombar porta comum é automático (1 ação, faz barulho). Você também pode Empurrar um alvo (Disputa de FOR). Uma vez por cena, Golpe Esmagador: um ataque corpo a corpo com +2 de dano."
     },
     {
      "nome": "Contenção Não Letal",
      "efeito": "Seus ataques corpo a corpo podem ser não letais sem penalidade (o alvo não cai abaixo de 1 Saúde. Ao chegar a 1, fica Inconsciente por 1 cena). Se você vencer a Imobilização por 4 ou mais, o alvo também fica Atordoado. Você pode manter até 2 alvos Contidos ao mesmo tempo."
     },
     {
      "nome": "Captura de Alvo Evasivo",
      "efeito": "Uma vez por cena, cancele 1 vantagem de fuga do alvo (atalho, veículo, escuridão ou multidão). Algemar um alvo Contido ou Rendido é automático (1 ação) em até 3 alvos por cena. O alvo capturado por você não foge da custódia nessa cena."
     }
    ]
   },
   {
    "nome": "Entradas Táticas",
    "attr": "DES",
    "resumo": "Ingresso em locais hostis ou desconhecidos.",
    "marcos": [
     {
      "nome": "Entrada Dinâmica",
      "efeito": "Na rodada em que a equipe invade um local, você e os aliados que entram com você agem antes dos inimigos, sem rolar Iniciativa. Uma vez por cena."
     },
     {
      "nome": "Limpeza de Cômodos",
      "efeito": "Ao entrar em um cômodo, o mestre revela 1 ameaça escondida ali (atirador, armadilha ou emboscada) antes de qualquer ação inimiga. Sem teste. Uma vez por cena."
     },
     {
      "nome": "Operação Noturna",
      "efeito": "Ignora as penalidades de Penumbra e de Escuridão (tabela do Cap. 10) e recebe +1 nos testes de furtividade tática (aproximar-se e entrar sem ser notado)."
     },
     {
      "nome": "Resgate de Reféns",
      "efeito": "+2 nos testes para proteger civis e reféns em perigo. Ao fim da cena, o risco de dano colateral cai 1 nível (de alto para médio, por exemplo)."
     },
     {
      "nome": "Assalto Coordenado",
      "efeito": "Uma vez por cena, até 3 agentes fazem um teste conjunto para uma ação em comum (entrar, render, invadir): todos rolam e o grupo usa o melhor resultado. Cada participante gasta a ação do turno. Se estiver sozinho (nenhum aliado a até 1 Quadra), faça em vez disso uma Entrada Solitária: role com Vantagem (2d10, o maior) e, se acertar, neutralize 1 capanga de guarda na entrada, sem teste. Se falhar, a Posição vira Desesperada."
     }
    ]
   },
   {
    "nome": "Condução e Perseguição",
    "attr": "DES",
    "resumo": "Veículos, bloqueios e alcance de alvos em fuga.",
    "marcos": [
     {
      "nome": "Direção Defensiva",
      "efeito": "+1 nos testes de condução sob chuva, tráfego pesado ou pressão (perseguição ou fuga)."
     },
     {
      "nome": "Perseguição Urbana",
      "efeito": "Em ruas que você já percorreu, uma falha leve (1 a 3 abaixo) no teste de perseguição não faz você perder o alvo. Só uma falha grave (4 ou mais abaixo) faz."
     },
     {
      "nome": "Bloqueios e Interceptação",
      "efeito": "Com 1 rodada de preparo, monte um bloqueio com veículos ou agentes. O alvo que passar por ali faz teste de condução ou DES (Dif. 12). Se falhar, é parado."
     },
     {
      "nome": "Pilotagem Especial",
      "efeito": "Você usa este Campo também para pilotar helicóptero, lancha e moto. Agentes sem este marco sofrem −2 nesses veículos."
     },
     {
      "nome": "Perseguição Total",
      "efeito": "Uma vez por perseguição, gaste 1 Recurso: role o teste de perseguição duas vezes e fique com o melhor resultado."
     }
    ]
   }
  ]
 },
 {
  "key": "inteligencia",
  "no": 2,
  "nome": "Inteligência",
  "desc": "Coleta, análise e interpretação de informação estratégica. Quem vê o desenho inteiro enquanto os outros veem pedaços.",
  "nucleo": "Análise Básica (cruza dois documentos e encontra discrepâncias) · Dossiê (ao entregar um relatório formal, o mestre revela uma conexão adicional).",
  "campos": [
   {
    "nome": "Análise de Dados",
    "attr": "INT",
    "resumo": "Padrões, códigos e síntese de informação.",
    "marcos": [
     {
      "nome": "Reconhecimento de Padrões",
      "efeito": "Ao reunir 3 pistas relacionadas, o mestre avisa que existe um padrão. Teste de INT + Campo (Dif. 9): sucesso revela o tipo do padrão (local, horário, método ou alvo)."
     },
     {
      "nome": "Criptografia",
      "efeito": "Decifra códigos simples sem teste (substituição, códigos de jornal). Códigos complexos: teste de INT + Campo (Dif. 12), e levam um dia de jogo."
     },
     {
      "nome": "Cruzamento de Bases",
      "efeito": "Ao cruzar duas bases de dados (registros, listas ou arquivos), receba 1 Pista de Profundidade sem teste. Uma vez por cena."
     },
     {
      "nome": "Modelagem Preditiva",
      "efeito": "Antes de uma cena, pergunte ao mestre onde Lupin pode agir. Ele aponta 3 locais possíveis, e um deles é o verdadeiro. Uma vez por sessão."
     },
     {
      "nome": "Síntese Estratégica",
      "efeito": "Uma vez por ato, junte todas as pistas do caso. O mestre revela o próximo alvo ou a próxima ação de Lupin."
     }
    ]
   },
   {
    "nome": "Inteligência de Fontes",
    "attr": "CAR",
    "resumo": "Informantes, contatos e redes humanas.",
    "marcos": [
     {
      "nome": "Recrutamento",
      "efeito": "Transforme 1 Contato em informante recorrente: uma vez por sessão ele dá 1 informação simples sem teste (além do uso de Contato por ato). Máximo de 2 informantes ativos."
     },
     {
      "nome": "Avaliação de Fontes",
      "efeito": "Teste de CAR + Campo (Dif. 9): sucesso revela se uma fonte está mentindo ou exagerando e qual das duas coisas."
     },
     {
      "nome": "Rede de Contatos",
      "efeito": "Ganhe 2 Contatos novos de perfis diferentes (por exemplo, um policial e um jornalista), definidos com o mestre."
     },
     {
      "nome": "Dupla Checagem",
      "efeito": "Quando receber informação de uma fonte, o mestre avisa na hora se ela foi plantada ou adulterada. Sem teste. Não revela quem plantou."
     },
     {
      "nome": "Controle de Agentes",
      "efeito": "Uma vez por sessão, obtenha 1 Pista Central da sua rede de informantes sem teste, desde que um Contato seu tenha ligação com o assunto."
     }
    ]
   },
   {
    "nome": "Contra-inteligência",
    "attr": "PER",
    "resumo": "Proteger segredos e achar quem os vaza.",
    "marcos": [
     {
      "nome": "Detecção de Vazamentos",
      "efeito": "Quando algo sigiloso vazar, você percebe na hora e o mestre diz por qual canal (pessoa, telefone ou documento). Sem teste. Não revela quem vazou."
     },
     {
      "nome": "Análise de Documentos",
      "efeito": "Ao examinar um documento, você detecta sozinho falsificações e adulterações comuns. As sofisticadas exigem teste de PER + Campo (Dif. 12)."
     },
     {
      "nome": "Desinformação Controlada",
      "efeito": "Teste de CAR + Campo (Dif. 9) para plantar uma informação falsa. Sucesso: Lupin e aliados agem como se fosse verdadeira até conseguirem checá-la (no mínimo uma cena). Uma vez por ato."
     },
     {
      "nome": "Segurança Operacional",
      "efeito": "Enquanto você planeja e conduz uma operação, inimigos sofrem −2 nos testes para antecipá-la ou descobri-la."
     },
     {
      "nome": "Caça à Toupeira",
      "efeito": "Uma vez por ato, o mestre aponta 1 NPC com acesso suspeito aos dados vazados. É uma pista, não prova de culpa."
     }
    ]
   },
   {
    "nome": "Geoespacial e Sinais",
    "attr": "INT",
    "resumo": "Mapas, rádio, rotas e imagens.",
    "marcos": [
     {
      "nome": "Mapas e Plantas",
      "efeito": "Ao estudar a planta ou o mapa de um local, o mestre revela 2 saídas ou pontos cegos dele. Sem teste."
     },
     {
      "nome": "Interceptação de Rádio",
      "efeito": "Com um receptor, escuta transmissões em frequências comuns (polícia, táxi e civis) sem teste. Frequências criptografadas ou militares: Dif. 12."
     },
     {
      "nome": "Triangulação de Sinais",
      "efeito": "Com 2 pontos de escuta, teste de INT + Campo (Dif. 9) localiza a origem de uma emissão com precisão de bairro."
     },
     {
      "nome": "Análise de Rotas",
      "efeito": "O mestre diz qual das 3 rotas de fuga mais prováveis o alvo vai usar. Sem teste. Uma vez por cena."
     },
     {
      "nome": "Imageamento Estratégico",
      "efeito": "Uma vez por ato, com fotos ou imagens aéreas, o mestre indica o esconderijo do alvo (precisão de quadra ou prédio)."
     }
    ]
   }
  ]
 },
 {
  "key": "forense",
  "no": 3,
  "nome": "Forense",
  "desc": "Análise de evidências, vestígios e reconstrução de cenas. Quem lê o que o crime deixou para trás.",
  "nucleo": "Cadeia de Custódia (evidência bem registrada vale +2 ao ser apresentada) · Coleta de Vestígios (coleta básica sem danificar a prova).",
  "campos": [
   {
    "nome": "Cena de Crime",
    "attr": "PER",
    "resumo": "Preservação e leitura de cenas.",
    "marcos": [
     {
      "nome": "Isolamento e Preservação",
      "efeito": "Depois de isolar a cena (1 ação), as pistas dela continuam disponíveis por mais 1 cena antes de se perderem ou serem contaminadas."
     },
     {
      "nome": "Reconstrução de Trajetória",
      "efeito": "Teste de PER + Campo (Dif. 9): descobre de onde partiu um tiro ou por onde alguém entrou e saiu."
     },
     {
      "nome": "Reconstrução de Sequência",
      "efeito": "Ao examinar a cena por 1 ação, o mestre diz a ordem em que ocorreram os 3 eventos principais. Sem teste."
     },
     {
      "nome": "Cena Forjada",
      "efeito": "Ao examinar uma cena, você percebe se ela foi manipulada e o mestre aponta 1 elemento falso. Sem teste."
     },
     {
      "nome": "Leitura Total da Cena",
      "efeito": "Uma vez por ato, faça 3 perguntas ao mestre sobre o que ocorreu ali. Ele responde a verdade de cada uma, com sim, não ou um fato curto."
     }
    ]
   },
   {
    "nome": "Vestígios e Impressões",
    "attr": "PER",
    "resumo": "Digitais, fibras, caligrafia e peças raras.",
    "marcos": [
     {
      "nome": "Papiloscopia",
      "efeito": "Coleta digitais de uma superfície sem teste. Para compará-las com um arquivo disponível, teste de PER + Campo (Dif. 9): sucesso identifica a pessoa ou revela que ela não consta."
     },
     {
      "nome": "Fibras e Resíduos",
      "efeito": "Teste de PER + Campo (Dif. 9): liga uma amostra de tecido, poeira ou solo a 1 local específico (loja, bairro ou ambiente)."
     },
     {
      "nome": "Grafotecnia",
      "efeito": "Compara 2 amostras de escrita ou assinatura com teste de PER + Campo (Dif. 9): sucesso diz se são do mesmo autor. Imitação habilidosa: Dif. 12."
     },
     {
      "nome": "Falsificações e Arte",
      "efeito": "Teste de PER + Campo (Dif. 9 para trabalho comum, Dif. 12 para profissional): diz se um documento ou obra é autêntico ou falso e, se for falso, que técnica foi usada."
     },
     {
      "nome": "Autenticação de Peças Raras",
      "efeito": "Ao examinar uma peça rara ou joia, o mestre diz se é original ou cópia, a origem e o dono anterior. Sem teste e sem limite de usos."
     }
    ]
   },
   {
    "nome": "Balística e Toxicologia",
    "attr": "INT",
    "resumo": "Armas, ferramentas, venenos e explosivos.",
    "marcos": [
     {
      "nome": "Balística Básica",
      "efeito": "Com projétil e arma em mãos, teste de INT + Campo (Dif. 9) liga um ao outro. Sem a arma, diz calibre e tipo."
     },
     {
      "nome": "Marcas de Ferramenta",
      "efeito": "Teste de INT + Campo (Dif. 9): identifica a ferramenta usada em um arrombamento ou cofre e o nível de habilidade de quem a usou."
     },
     {
      "nome": "Toxicologia",
      "efeito": "Com uma amostra e um laboratório básico, teste de INT + Campo (Dif. 9) identifica a toxina ou droga. Substâncias raras: Dif. 12."
     },
     {
      "nome": "Explosivos e Resíduos",
      "efeito": "Teste de INT + Campo (Dif. 9): diz o tipo e a origem aproximada (militar, civil ou caseira) de um explosivo."
     },
     {
      "nome": "Perícia Combinada",
      "efeito": "Ao ter 2 laudos diferentes sobre o mesmo caso, una-os e receba 1 Pista de Profundidade extra sem teste. Uma vez por ato."
     }
    ]
   },
   {
    "nome": "Medicina Legal e Laboratório",
    "attr": "INT",
    "resumo": "Corpos, sangue, DNA e análises de campo.",
    "marcos": [
     {
      "nome": "Tanatologia",
      "efeito": "Ao examinar um corpo, sem teste: horário da morte (margem de 2 horas) e causa provável."
     },
     {
      "nome": "Sangue e Tipagem",
      "efeito": "Lê padrões de manchas (direção, altura e tipo de golpe) e determina o tipo sanguíneo. Sem teste, ou Dif. 9 se a cena foi limpa ou alterada."
     },
     {
      "nome": "Genética Forense",
      "efeito": "Material de DNA enviado ao laboratório tem resultado em 3 dias de jogo. Sem teste."
     },
     {
      "nome": "Odontologia e Antropologia",
      "efeito": "Com restos mortais ou marcas de mordida, teste de INT + Campo (Dif. 9) identifica a pessoa, se houver registro, ou descreve idade, sexo, altura e tipo de ferimento."
     },
     {
      "nome": "Laboratório Móvel",
      "efeito": "Análises que levariam dias de laboratório saem em poucas horas, no próprio local. Até 2 análises por sessão."
     }
    ]
   }
  ]
 },
 {
  "key": "investigacao",
  "no": 4,
  "nome": "Investigação",
  "desc": "Interrogatórios, vigilância, infiltração e investigação de suspeitos. Quem trabalha com gente, rua e paciência.",
  "nucleo": "Entrevista Básica (conversa de rotina com testemunhas: fatos simples sem teste) · Campana (vigilância a pé por algumas horas).",
  "campos": [
   {
    "nome": "Interrogatório",
    "attr": "CAR",
    "resumo": "Conversas difíceis com pessoas que não querem falar.",
    "marcos": [
     {
      "nome": "Rapport",
      "efeito": "+2 no teste de CAR + Campo na primeira conversa amistosa com cada testemunha ou suspeito. Não vale em conversas seguintes com a mesma pessoa."
     },
     {
      "nome": "Leitura de Mentiras",
      "efeito": "Uma vez por conversa, teste de CAR + Campo (Dif. 9): sucesso revela se o alvo mentiu durante a conversa. Não diz qual frase nem sobre o quê."
     },
     {
      "nome": "Pressão Psicológica",
      "efeito": "Teste de CAR + Campo contra a Resistência Social do alvo. Sucesso: o alvo sofre 1 Estresse e entrega 1 informação que escondia."
     },
     {
      "nome": "Confissão Dirigida",
      "efeito": "Depois de um sucesso em Rapport ou Pressão Psicológica, teste de CAR + Campo (Dif. 12): o suspeito revela qual foi seu papel no crime (executor, mandante, informante ou cúmplice)."
     },
     {
      "nome": "Interrogatório Mestre",
      "efeito": "Ao interrogar um alvo treinado (criminoso profissional ou agente), a Dificuldade do teste cai 1 nível (−3). Vale em todos os interrogatórios."
     }
    ]
   },
   {
    "nome": "Vigilância e Campana",
    "attr": "PER",
    "resumo": "Seguir e observar sem ser visto.",
    "marcos": [
     {
      "nome": "Seguimento a Pé",
      "efeito": "Segue alvo em ambiente público sem ser notado. Sem teste se o alvo não suspeita de nada. Se suspeita, teste de PER + Campo (Dif. 9)."
     },
     {
      "nome": "Seguimento Veicular",
      "efeito": "Igual ao Seguimento a Pé, mas de carro: sem teste se o alvo não suspeita, e teste de PER + Campo (Dif. 9) se ele suspeita."
     },
     {
      "nome": "Vigilância Eletrônica",
      "efeito": "Instala grampo ou escuta ambiental em 1 cena, com teste de PER + Campo (Dif. 9). Exige mandado. Sem mandado, o uso custa 1 de Credibilidade."
     },
     {
      "nome": "Equipe de Vigilância",
      "efeito": "Coordena até 3 agentes no seguimento: a equipe só perde o alvo se falhar em 2 testes seguidos."
     },
     {
      "nome": "Olhos em Toda Parte",
      "efeito": "Uma vez por ato, monitore até 3 locais ao mesmo tempo por 1 cena. O mestre avisa quando o alvo aparecer em qualquer um deles."
     }
    ]
   },
   {
    "nome": "Infiltração e Disfarce",
    "attr": "CAR",
    "resumo": "Entrar onde não foram convidados.",
    "marcos": [
     {
      "nome": "Identidade de Cobertura",
      "efeito": "Cria uma identidade falsa em 1 dia de jogo, com documentos que passam em checagens comuns. Checagem a fundo exige teste de quem investiga (Dif. 12). Uma identidade por vez."
     },
     {
      "nome": "Disfarce Físico",
      "efeito": "Altere sua aparência com 1 cena de preparo. Quem já conhece você precisa de teste de PER (Dif. 12) para reconhecê-lo. Desconhecidos não reconhecem."
     },
     {
      "nome": "Imersão Social",
      "efeito": "+2 nos testes sociais em eventos de alta sociedade e ambientes fechados (clubes, festas e repartições)."
     },
     {
      "nome": "Agente Duplo",
      "efeito": "Mantém duas lealdades sem ser descoberto. Uma vez por cena, declare que um NPC aliado é seu contato. Se for plausível, o mestre aceita e o NPC vira seu Contato."
     },
     {
      "nome": "Infiltração Profunda",
      "efeito": "Enquanto estiver infiltrado, não faz testes de exposição durante 1 ato inteiro. Um erro grave (revelar a identidade ou agir contra a cobertura) encerra o efeito."
     }
    ]
   },
   {
    "nome": "Rua e Pesquisa",
    "attr": "INT",
    "resumo": "Informantes, arquivos e dinheiro.",
    "marcos": [
     {
      "nome": "Informantes de Rua",
      "efeito": "Em qualquer bairro que visitar, ganha 1 Contato local (pessoa comum da região). Ele dá boatos e informações simples sem teste e permanece com você enquanto o caso durar."
     },
     {
      "nome": "Pesquisa Documental",
      "efeito": "Em arquivos e cartórios, encontra o registro buscado em 1 hora de jogo. Sem teste para informação pública. Informação restrita: Dif. 9."
     },
     {
      "nome": "Rastreamento de Dinheiro",
      "efeito": "Teste de INT + Campo (Dif. 9): segue 1 transação até o destino (conta, empresa ou esconderijo). Se passar por 3 ou mais contas: Dif. 12."
     },
     {
      "nome": "Arquivos Internacionais",
      "efeito": "Consulta bases do FBI e de polícias estrangeiras sem pedir autorização formal e sem custo de Credibilidade. A consulta leva 1 dia de jogo."
     },
     {
      "nome": "Faro do Caso",
      "efeito": "Uma vez por ato, o mestre aponta a pista mais promissora que o grupo ainda não explorou."
     }
    ]
   }
  ]
 },
 {
  "key": "cibernetica",
  "no": 5,
  "nome": "Cibernética",
  "desc": "Rastreamento digital, invasão de sistemas, recuperação de dados e crimes tecnológicos. Em 2001, quase ninguém sabe o que vocês fazem, e todos precisam de vocês.",
  "nucleo": "Informática Básica (opera sistemas e redes comuns) · Segurança Digital (reconhece sinais de invasão e protege arquivos).",
  "campos": [
   {
    "nome": "Rastreamento Digital",
    "attr": "INT",
    "resumo": "Logs, linhas telefônicas e sinais.",
    "marcos": [
     {
      "nome": "Logs e Registros",
      "efeito": "Ao ler registros de acesso, identifica horários e usuários envolvidos. Sem teste se o registro está completo. Se está parcial: Dif. 9."
     },
     {
      "nome": "Rastreio de Linhas",
      "efeito": "Teste de INT + Campo (Dif. 9): segue uma conexão ou linha fixa até a origem (endereço ou central telefônica)."
     },
     {
      "nome": "Telefonia Móvel e Pagers",
      "efeito": "Com o aparelho ou o número, obtém o histórico de chamadas e mensagens dos últimos 30 dias, sem teste. Vale para aparelhos e pagers de 2001."
     },
     {
      "nome": "Triangulação Móvel",
      "efeito": "Teste de INT + Campo (Dif. 9): localiza um celular ligado em uma região de poucas quadras."
     },
     {
      "nome": "Fantasma na Rede",
      "efeito": "Ao rastrear um alvo que apagou seus passos, a Dificuldade cai 1 nível (−3) e o mestre revela ao menos o último ponto de acesso dele."
     }
    ]
   },
   {
    "nome": "Invasão e Defesa",
    "attr": "INT",
    "resumo": "Entrar em sistemas e impedir que entrem.",
    "marcos": [
     {
      "nome": "Quebra de Senhas",
      "efeito": "Descobre senhas fracas ou padronizadas (datas, nomes) sem teste, em 1 hora. Senhas fortes: teste de INT + Campo (Dif. 12)."
     },
     {
      "nome": "Engenharia Social",
      "efeito": "Teste de CAR ou INT + Campo (Dif. 9, ou Dif. 12 se o alvo for treinado) para convencer alguém a entregar um acesso. Escolha o atributo ao declarar."
     },
     {
      "nome": "Intrusão em Sistemas",
      "efeito": "Teste de INT + Campo (Dif. 12): invade rede corporativa ou banco de dados protegido e lê os arquivos. Margem forte (4 ou mais) não deixa rastro. Margem simples deixa um registro que pode ser rastreado."
     },
     {
      "nome": "Defesa Ativa",
      "efeito": "Quando alguém invadir um sistema que você protege, você é avisado na hora e escolhe: bloquear (a invasão falha) ou rastrear (teste de INT + Campo, Dif. 12, localiza o invasor)."
     },
     {
      "nome": "Controle Remoto Total",
      "efeito": "Uma vez por ato, teste de INT + Campo (Dif. 12): assume as portas, câmeras e alarmes de um prédio por 1 cena. Exige acesso à rede do prédio."
     }
    ]
   },
   {
    "nome": "Recuperação de Dados",
    "attr": "INT",
    "resumo": "Arquivos apagados e informação escondida.",
    "marcos": [
     {
      "nome": "Recuperação de Arquivos",
      "efeito": "Recupera arquivos apagados de discos e disquetes. Sem teste se estão intactos. Se foram sobrescritos: Dif. 9."
     },
     {
      "nome": "Análise de Mídias",
      "efeito": "Ao examinar um disco, fita ou CD, o mestre entrega 1 pista presente na mídia, sem teste. Pistas escondidas: Dif. 9."
     },
     {
      "nome": "Criptoanálise Prática",
      "efeito": "Teste de INT + Campo (Dif. 12): quebra uma cifra de uso comercial ou criminoso em 1 hora e revela o conteúdo."
     },
     {
      "nome": "Esteganografia",
      "efeito": "Ao examinar imagem, áudio ou documento suspeito, teste de INT + Campo (Dif. 9): revela se há mensagem escondida e a extrai."
     },
     {
      "nome": "Arquivo Impossível",
      "efeito": "Uma vez por ato, recupere os dados de uma mídia danificada (queimada, quebrada ou molhada) sem teste. O mestre entrega 1 Pista Central."
     }
    ]
   },
   {
    "nome": "Sistemas e Fraudes",
    "attr": "INT",
    "resumo": "Alarmes, câmeras e dinheiro eletrônico.",
    "marcos": [
     {
      "nome": "Sistemas de Alarme",
      "efeito": "Teste de INT + Campo (Dif. 9): desarma ou contorna um alarme comercial sem disparar. Alarmes bancários ou militares: Dif. 15."
     },
     {
      "nome": "CFTV",
      "efeito": "Ao recuperar e analisar uma gravação de câmera, o mestre entrega 1 detalhe útil (rosto, placa ou horário). Sem teste se a gravação existe."
     },
     {
      "nome": "Fraudes Bancárias",
      "efeito": "Ao examinar extratos ou cartões, identifica a transação fraudulenta sem teste. Teste de INT + Campo (Dif. 9) revela como a fraude foi feita."
     },
     {
      "nome": "Redes Financeiras",
      "efeito": "Teste de INT + Campo (Dif. 12): segue dinheiro por contas e transferências internacionais até o beneficiário final."
     },
     {
      "nome": "Mestre de Sistemas Bancários",
      "efeito": "Uma vez por ato, teste de INT + Campo (Dif. 12): congela ou desvia 1 transação bancária por 1 cena."
     }
    ]
   }
  ]
 },
 {
  "key": "perfil-criminal",
  "no": 6,
  "nome": "Perfil Criminal",
  "desc": "Análise de comportamento, padrões e previsão das ações de criminosos. Quem pensa como o alvo sem se tornar o alvo.",
  "nucleo": "Psicologia Básica (lê estados emocionais comuns) · Leitura de Comportamento (percebe sinais de nervosismo, mentira e hostilidade).",
  "campos": [
   {
    "nome": "Análise Comportamental",
    "attr": "INT",
    "resumo": "Assinaturas, padrões e geografia do crime.",
    "marcos": [
     {
      "nome": "Assinatura Criminal",
      "efeito": "Ao examinar uma cena, o mestre diz se ela tem a assinatura de um autor já conhecido e descreve 1 traço marcante. Sem teste."
     },
     {
      "nome": "Padrões de Reincidência",
      "efeito": "Com 2 ou mais casos do mesmo autor, teste de INT + Campo (Dif. 9): o mestre diz o intervalo de tempo ou o gatilho que costuma levá-lo ao próximo crime."
     },
     {
      "nome": "Perfil Geográfico",
      "efeito": "Com 3 ou mais locais ligados ao autor, teste de INT + Campo (Dif. 9): estima o bairro ou distrito onde ele mora ou se esconde."
     },
     {
      "nome": "Perfil Psicológico Completo",
      "efeito": "Com ao menos 3 pistas sobre o autor, o mestre descreve 2 valores, 2 medos e 1 limite dele (o que ele nunca faz). Sem teste."
     },
     {
      "nome": "Prever o Próximo Passo",
      "efeito": "Uma vez por ato, o mestre indica o próximo alvo de Lupin entre 2 opções, e uma delas é a verdadeira."
     }
    ]
   },
   {
    "nome": "Psicologia do Alvo",
    "attr": "PER",
    "resumo": "Foco na mente do próprio Lupin.",
    "marcos": [
     {
      "nome": "Motivação",
      "efeito": "Quando Lupin escolher um alvo, o mestre revela o motivo principal da escolha (valor, desafio, vingança ou mensagem). Sem teste. Uma vez por alvo."
     },
     {
      "nome": "Vaidade e Ego",
      "efeito": "O mestre revela 1 tipo de isca que atrai Lupin. Montar uma armadilha com essa isca dá +2 nos testes da equipe para preparar a armadilha."
     },
     {
      "nome": "Hábitos e Disfarces",
      "efeito": "Ao observar uma pessoa por 1 cena, teste de PER + Campo (Dif. 12): revela se ela tem traços de comportamento de Lupin (postura, gesto ou fala), mesmo disfarçada."
     },
     {
      "nome": "Mente do Mestre-Ladrão",
      "efeito": "+2 em todos os testes contra planos, truques e armadilhas de Lupin (resistir, descobrir e reagir)."
     },
     {
      "nome": "Espelho de Lupin",
      "efeito": "Uma vez por ato, descreva o plano que Lupin faria, em até 4 etapas. O mestre responde “certo”, “parcial” ou “errado” para cada uma. Cada etapa certa dá +1 à equipe nos testes contra esse plano (máximo +2 por teste), até o fim do ato."
     }
    ]
   },
   {
    "nome": "Negociação e Crise",
    "attr": "CAR",
    "resumo": "Conversas sob fogo cruzado.",
    "marcos": [
     {
      "nome": "Escuta Ativa",
      "efeito": "Ao conversar com pessoa em crise (pânico, luto ou medo), ganha a confiança dela sem teste. Ela responde com sinceridade até o fim da cena, a menos que seja ameaçada."
     },
     {
      "nome": "Negociação com Reféns",
      "efeito": "+2 nos testes de negociação com reféns e sequestradores."
     },
     {
      "nome": "Desescalada",
      "efeito": "Antes de o combate começar, teste de CAR + Campo (Dif. 12). Sucesso: o grupo hostil baixa as armas e o combate só começa se alguém o reiniciar. Falha: o combate começa normalmente."
     },
     {
      "nome": "Mediação Política",
      "efeito": "Teste de CAR + Campo (Dif. 12): faz 2 facções ou órgãos em conflito chegarem a um acordo temporário, que dura até o fim da sessão ou até uma das partes quebrá-lo."
     },
     {
      "nome": "Acordo Impossível",
      "efeito": "Uma vez por ato, consiga um acordo entre partes que se recusam a conversar, sem teste. O mestre pode vetar cláusulas que contrariem o objetivo central de uma parte."
     }
    ]
   },
   {
    "nome": "Vitimologia e Testemunhas",
    "attr": "PER",
    "resumo": "Vítimas, memória e erro humano.",
    "marcos": [
     {
      "nome": "Entrevista Cognitiva",
      "efeito": "Ao entrevistar uma testemunha, teste de PER + Campo (Dif. 9): obtém 1 detalhe extra (cor, número ou rosto) sem sugestionar a memória dela."
     },
     {
      "nome": "Memória e Falsos Testemunhos",
      "efeito": "Teste de PER + Campo (Dif. 9): detecta uma falsa lembrança ou relatos combinados entre testemunhas."
     },
     {
      "nome": "Vitimologia",
      "efeito": "Ao estudar a vítima, o mestre diz por que ela foi escolhida (vínculo, rotina ou oportunidade). Sem teste. Uma vez por vítima."
     },
     {
      "nome": "Perfil de Quadrilha",
      "efeito": "Com 3 ou mais pistas ou membros de um grupo criminoso, o mestre indica o papel de cada um (líder, executor ou apoio) e a hierarquia entre eles. Sem teste."
     },
     {
      "nome": "Reconstituição da Mente do Crime",
      "efeito": "Uma vez por ato, numa cena de crime, o mestre descreve em ordem de 3 a 5 decisões do autor durante o crime, dizendo o que foi planejado e o que foi improviso."
     }
    ]
   }
  ]
 },
 {
  "key": "comando",
  "no": 7,
  "nome": "Comando",
  "desc": "Planejamento, coordenação de operações, gestão de recursos e liderança. Transformam talento isolado em equipe.",
  "nucleo": "Liderança (dá ordens claras e é obedecido por NPCs subordinados) · Protocolo Institucional (conhece trâmites e canais corretos).",
  "campos": [
   {
    "nome": "Planejamento Operacional",
    "attr": "INT",
    "resumo": "Planos, contingências e coordenação.",
    "marcos": [
     {
      "nome": "Briefing",
      "efeito": "Antes de uma operação, gaste 1 cena de preparo. Cada aliado recebe +1 no primeiro teste da operação."
     },
     {
      "nome": "Planos de Contingência",
      "efeito": "Uma vez por operação, faça 1 flashback de Preparo útil sem pagar o 1 Estresse dele."
     },
     {
      "nome": "Coordenação Multiagências",
      "efeito": "Pedidos de apoio a DEIC, FBI e outras agências durante uma operação são atendidos sem teste e sem custo de Credibilidade, desde que razoáveis."
     },
     {
      "nome": "Operação em Camadas",
      "efeito": "Divida a operação em 2 frentes antes de começar. Se uma frente falhar, a outra segue sem sofrer a complicação, e as consequências ficam só na frente que falhou."
     },
     {
      "nome": "Plano Perfeito",
      "efeito": "Uma vez por ato, declare Plano Perfeito para 1 operação: todos os flashbacks de preparação da equipe nela (Cap. 13A) custam 1 Estresse a menos (mínimo 0)."
     }
    ]
   },
   {
    "nome": "Logística e Recursos",
    "attr": "INT",
    "resumo": "Equipamentos, verbas e apoio.",
    "marcos": [
     {
      "nome": "Requisição",
      "efeito": "Itens Comuns e Requisitados (Cap. 14) são entregues na hora, sem gastar Recursos. Itens Especiais continuam custando."
     },
     {
      "nome": "Orçamento e Verbas",
      "efeito": "No início de cada ato, ao recarregar seus Recursos Institucionais, recupera +1 ponto."
     },
     {
      "nome": "Apoio Aéreo",
      "efeito": "Chame helicóptero ou drone: ele chega em até 1 cena, em vez de 1 hora. Custa 1 Recurso por chamada, mesmo que seu Cargo seja menor que 3."
     },
     {
      "nome": "Cadeia de Suprimento Internacional",
      "efeito": "Obtém materiais e equipamentos do FBI estando no Brasil e do DEIC estando nos EUA, com o mesmo prazo e o mesmo custo do local de origem."
     },
     {
      "nome": "Arsenal sob Demanda",
      "efeito": "Uma vez por ato, obtém na hora qualquer 1 item razoável do Cap. 14, inclusive Especial, sem gastar Recursos e sem exigir Cargo. O limite de +2 de bônus de equipamento continua valendo."
     }
    ]
   },
   {
    "nome": "Liderança e Moral",
    "attr": "CAR",
    "resumo": "Equipes e pressão emocional.",
    "marcos": [
     {
      "nome": "Ordem Clara",
      "efeito": "Ao dar uma ordem clara a um aliado, ele recebe +1 no teste para cumpri-la. Uma ordem por aliado por cena."
     },
     {
      "nome": "Inspirar",
      "efeito": "Gaste 1 Estresse: um aliado à vista recebe +2 em 1 teste importante. Declare antes de ele rolar."
     },
     {
      "nome": "Gestão de Estresse",
      "efeito": "Em uma cena de descanso, 1 aliado recupera 1 Estresse a mais que o normal. Um aliado por cena."
     },
     {
      "nome": "Comando em Crise",
      "efeito": "Em situações de pânico ou medo, você e os aliados que podem ouvi-lo ignoram as penalidades de medo."
     },
     {
      "nome": "Autoridade Absoluta",
      "efeito": "Uma vez por ato, uma ordem sua é obedecida sem teste por NPCs subordinados, desde que não contrarie a sobrevivência nem a lealdade fundamental deles."
     }
    ]
   },
   {
    "nome": "Política e Diplomacia",
    "attr": "CAR",
    "resumo": "Imprensa, leis e relações entre órgãos.",
    "marcos": [
     {
      "nome": "Relações com Imprensa",
      "efeito": "Ao lidar com a mídia, toda perda de Credibilidade causada por ela é reduzida em 1 (mínimo 0)."
     },
     {
      "nome": "Mandados e Legislação",
      "efeito": "Teste de CAR + Campo (Dif. 9): um mandado que levaria 1 dia sai em 1 cena, desde que haja justificativa legal."
     },
     {
      "nome": "Cooperação Internacional",
      "efeito": "Em disputas de jurisdição entre DEIC e FBI, você faz a mediação: o conflito se resolve sem teste e nenhum dos lados perde Credibilidade."
     },
     {
      "nome": "Blindagem Política",
      "efeito": "Proteja 1 aliado de uma investigação interna: ele não sofre punição nem perde Credibilidade por isso até o fim da sessão."
     },
     {
      "nome": "Mão na Alta Cúpula",
      "efeito": "Uma vez por ato, abra um canal direto com 1 membro da Alta Cúpula. Ele ouve e fornece autorização, informação ou apoio razoável (decisão do mestre), sem teste."
     }
    ]
   }
  ]
 }
]
};
