  const typeColors = {
    normal: 'type-normal', fire: 'type-fire', water: 'type-water',
    electric: 'type-electric', grass: 'type-grass', ice: 'type-ice',
    fighting: 'type-fighting', poison: 'type-poison', ground: 'type-ground',
    flying: 'type-flying', psychic: 'type-psychic', bug: 'type-bug',
    rock: 'type-rock', ghost: 'type-ghost', dragon: 'type-dragon',
    dark: 'type-dark', steel: 'type-steel', fairy: 'type-fairy'
  };

  const regionData = {
    Kanto: {
      color: '#F08030',
      pokemons: [
        {
          name: 'Blastoise', id: 9, types: ['water'],
          description: 'Blastoise é um pokemon do tipo água com canhões de água em sua carapaça. Ele comprime a água com incrível força e pode disparar projéteis precisos capazes de perfurar aço.',
          weaknesses: ['electric', 'grass']
        },
        {
          name: 'Charizard X', id: 6, types: ['fire', 'dragon'],
          description: 'A forma Mega X de Charizard mudou seu tipo para fogo e dragão. Suas chamas ficam azuladas e sua aparência se torna mais agressiva e poderosa, com garras afiadas como lâminas.',
          weaknesses: ['ground', 'rock', 'dragon']
        },
        {
          name: 'Gengar', id: 94, types: ['ghost', 'poison'],
          description: 'Gengar se esconde nas sombras dos corredores escuros. Ele se diverte assustando as pessoas e pode baixar a temperatura ambiente em 5°C apenas com sua presença.',
          weaknesses: ['ground', 'psychic', 'ghost', 'dark']
        },
        {
          name: 'Nidoking', id: 34, types: ['poison', 'ground'],
          description: 'Nidoking é um pokemon poderoso com uma cauda que pode esmagar e derrubar torres. Sua pele dura como aço e seu chifre contém veneno letal que flui ao menor arranhão.',
          weaknesses: ['water', 'ice', 'ground', 'psychic']
        },
        {
          name: 'Primeape', id: 57, types: ['fighting'],
          description: 'Primeape fica furioso com facilidade e nunca perdoa quem o irrita. Ele persegue seu alvo implacavelmente, mesmo que isso signifique correr até a exaustão total.',
          weaknesses: ['flying', 'psychic', 'fairy']
        },
        {
          name: 'Arcanine', id: 59, types: ['fire'],
          description: 'Arcanine é um pokemon lendário conhecido por sua velocidade incrível, capaz de correr 10.000 quilômetros em um único dia. Sua crina majestosa é admirada há séculos.',
          weaknesses: ['water', 'ground', 'rock']
        }
      ]
    },
    Johto: {
      color: '#C03028',
      pokemons: [
        {
          name: 'Typhlosion', id: 157, types: ['fire'],
          description: 'Typhlosion cria explosões ardentes cobrindo-se de chamas intensas. Quando irritado, lança chamas que podem transformar tudo em cinzas num raio devastador.',
          weaknesses: ['water', 'ground', 'rock']
        },
        {
          name: 'Totodile', id: 158, types: ['water'],
          description: 'Totodile é brincalhão e adora morder tudo com suas mandíbulas poderosas. Apesar de pequeno, sua mordida é incrivelmente forte e ele adora mostrar sua energia.',
          weaknesses: ['electric', 'grass']
        },
        {
          name: 'Umbreon', id: 197, types: ['dark'],
          description: 'Umbreon evoluiu pela exposição à lua. Seus anéis brilham misteriosamente à noite e ele pode assustar adversários com pulsos de energia lunar assustadores.',
          weaknesses: ['fighting', 'bug', 'fairy']
        },
        {
          name: 'Steelix', id: 208, types: ['steel', 'ground'],
          description: 'Steelix vive subterrâneo a mais de 1km de profundidade. Seu corpo, mais duro que diamante, é moldado pela pressão extrema e pelo ferro ingerido ao longo dos séculos.',
          weaknesses: ['fire', 'water', 'fighting', 'ground']
        },
        {
          name: 'Scizor', id: 212, types: ['bug', 'steel'],
          description: 'Scizor tem garras de aço com marcas que parecem olhos. Ele as agita para intimidar inimigos e pode esmagar qualquer coisa com força esmagadora impossível de escapar.',
          weaknesses: ['fire']
        },
        {
          name: 'Ursaring', id: 217, types: ['normal'],
          description: 'Ursaring é um pokemon territorial extremamente agressivo. Suas garras afiadas e sua força bruta são temidas por todos que se aventuram em seu território nas florestas.',
          weaknesses: ['fighting']
        }
      ]
    },
    Hoenn: {
      color: '#6890F0',
      pokemons: [
        {
          name: 'Sceptile', id: 254, types: ['grass'],
          description: 'Sceptile é o guardião da floresta. Ele salta entre os galhos com agilidade sobre-humana e suas sementes crescem em árvores completas em poucas horas.',
          weaknesses: ['fire', 'ice', 'poison', 'flying', 'bug']
        },
        {
          name: 'Gardevoir', id: 282, types: ['psychic', 'fairy'],
          description: 'Gardevoir é extremamente leal ao seu treinador e pode criar pequenos buracos negros para proteger aqueles que ama. Ela percebe o futuro com clareza absoluta.',
          weaknesses: ['ghost', 'poison', 'steel']
        },
        {
          name: 'Aggron', id: 306, types: ['steel', 'rock'],
          description: 'Aggron é um poderoso pokemon blindado que vive em montanhas. Se seu território for danificado, ele ocasionalmente traz solo e planta árvores para restaurar o local.',
          weaknesses: ['water', 'fighting', 'ground']
        },
        {
          name: 'Salamence', id: 373, types: ['dragon', 'flying'],
          description: 'Salamence realizou seu sonho de voar e suas asas cresceram por pura força de vontade. Quando enfurecido, ele queima tudo com chamas dracônicas implacáveis.',
          weaknesses: ['ice', 'rock', 'dragon', 'fairy']
        },
        {
          name: 'Metagross', id: 376, types: ['steel', 'psychic'],
          description: 'Metagross tem quatro cérebros que trabalham em conjunto, superando qualquer supercomputador. Ele flutua usando magnetismo e analisa tudo com precisão fria e calculista.',
          weaknesses: ['fire', 'ground', 'ghost', 'dark']
        },
        {
          name: 'Rayquaza', id: 384, types: ['dragon', 'flying'],
          description: 'Rayquaza vive na camada de ozônio e só desce para descansar. Ele é o senhor dos céus e dizem que sua raiva pode alterar o clima do planeta inteiro.',
          weaknesses: ['ice', 'rock', 'dragon', 'fairy']
        }
      ]
    },
    Sinnoh: {
      color: '#A890F0',
      pokemons: [
        {
          name: 'Torterra', id: 389, types: ['grass', 'ground'],
          description: 'Torterra carrega um ecossistema inteiro em suas costas. Grupos de pokemon pequenos costumam viver nas árvores de sua concha, migrando quando ele se move.',
          weaknesses: ['fire', 'ice', 'flying', 'bug']
        },
        {
          name: 'Infernape', id: 392, types: ['fire', 'fighting'],
          description: 'Infernape usa um estilo de luta único que combina artes marciais com chamas. Sua coroa de fogo nunca se apaga durante o combate e queima com sua determinação.',
          weaknesses: ['water', 'ground', 'flying', 'psychic']
        },
        {
          name: 'Luxray', id: 405, types: ['electric'],
          description: 'Luxray tem olhos capazes de ver através de qualquer obstáculo, como raios-X. Ele consegue enxergar presas escondidas atrás de paredes ou na escuridão total.',
          weaknesses: ['ground']
        },
        {
          name: 'Lucario', id: 448, types: ['fighting', 'steel'],
          description: 'Lucario pode detectar auras de vida a quilômetros de distância. Ele lê os pensamentos e movimentos dos adversários através de suas ondas de aura e reage com precisão.',
          weaknesses: ['fire', 'fighting', 'ground']
        },
        {
          name: 'Electivire', id: 466, types: ['electric'],
          description: 'Electivire pressiona suas duas caudas contra o inimigo e libera mais de 20.000 volts de eletricidade. Seus golpes são devastadores e sua velocidade é impressionante.',
          weaknesses: ['ground']
        },
        {
          name: 'Dusknoir', id: 477, types: ['ghost'],
          description: 'Dusknoir recebe sinais do mundo espiritual e guia as almas perdidas. A antena em sua cabeça captura ondas de rádio do além, ditando suas missões sombrias.',
          weaknesses: ['ghost', 'dark']
        }
      ]
    },
    Unova: {
      color: '#78C850',
      pokemons: [
        {
          name: 'Emboar', id: 500, types: ['fire', 'fighting'],
          description: 'Emboar combina poder de fogo com artes marciais formidáveis. Sua barba flamejante e seus punhos ardentes podem derreter rochas com um único soco devastador.',
          weaknesses: ['water', 'ground', 'flying', 'psychic']
        },
        {
          name: 'Darmanitan', id: 555, types: ['fire'],
          description: 'Darmanitan é tão forte que pode derrubar um arranha-céu com um só soco. Quando sua saúde baixa, ele entra no Modo Zen e sua personalidade muda completamente.',
          weaknesses: ['water', 'ground', 'rock']
        },
        {
          name: 'Krookodile', id: 553, types: ['ground', 'dark'],
          description: 'Krookodile vive em grupos na areia do deserto e é extremamente agressivo. Ele nunca deixa sua presa escapar, perseguindo-a com mandíbulas implacáveis.',
          weaknesses: ['water', 'grass', 'ice', 'fighting', 'bug', 'fairy']
        },
        {
          name: 'Chandelure', id: 609, types: ['ghost', 'fire'],
          description: 'Chandelure queima o espírito dos vividos com suas chamas roxas. Dizem que se você sentir um arrepio, é porque um Chandelure está perto, pronto para devorar sua alma.',
          weaknesses: ['water', 'ground', 'rock', 'ghost', 'dark']
        },
        {
          name: 'Beartic', id: 614, types: ['ice'],
          description: 'Beartic vive nas regiões geladas e pode congelar sua respiração para criar gelo instantaneamente. Seus braços poderosos quebram icebergs como se fossem vidro.',
          weaknesses: ['fire', 'fighting', 'rock', 'steel']
        },
        {
          name: 'Zoroark', id: 571, types: ['dark'],
          description: 'Zoroark pode criar ilusões tão perfeitas que confundem até os sensores mais avançados. Ele protege seu bando enganando inimigos com mundos irreais aterrorizantes.',
          weaknesses: ['fighting', 'bug', 'fairy']
        }
      ]
    },
    Alola: {
      color: '#F85888',
      pokemons: [
        {
          name: 'Greninja', id: 658, types: ['water', 'dark'],
          description: 'Greninja cria shurikens de água comprimida que podem cortar aço. Ele se move com a velocidade e furtividade de um ninja, desaparecendo em nuvens de fumaça.',
          weaknesses: ['electric', 'grass', 'fighting', 'bug', 'fairy']
        },
        {
          name: 'Pangoro', id: 675, types: ['fighting', 'dark'],
          description: 'Pangoro é um pokemon bruto que usa suas garras para morder e esmagar. Apesar de sua natureza violenta, ele protege os fracos com uma honra surpreendente.',
          weaknesses: ['fighting', 'flying', 'fairy']
        },
        {
          name: 'Tyrantrum', id: 697, types: ['rock', 'dragon'],
          description: 'Tyrantrum é o rei indiscutível da era pré-histórica. Suas mandíbulas imensas podiam triturar montanhas e sua presença impunha medo em todos os seres vivos.',
          weaknesses: ['ice', 'fighting', 'ground', 'steel', 'dragon', 'fairy']
        },
        {
          name: 'Avalugg', id: 713, types: ['ice'],
          description: 'Avalugg carrega grupos de Bergmite nas costas. Seu corpo gigantesco é mais duro que aço e ele esmaga qualquer coisa que ouse se colocar em seu caminho.',
          weaknesses: ['fire', 'fighting', 'rock', 'steel']
        },
        {
          name: 'Pyroar', id: 668, types: ['fire', 'normal'],
          description: 'Pyroar é o rei das savanas, cujo rugido flamejante pode ser ouvido a quilômetros. A juba flamejante dos machos demonstra sua força e liderança no bando.',
          weaknesses: ['water', 'ground', 'rock', 'fighting']
        },
        {
          name: 'Talonflame', id: 663, types: ['fire', 'flying'],
          description: 'Talonflame é um predador aéreo de velocidade assustadora. Ele mergulha em combate a 500 km/h e suas garras flamejantes dilaceram a presa sem piedade.',
          weaknesses: ['water', 'electric', 'rock']
        }
      ]
    },
    Galar: {
      color: '#A040A0',
      pokemons: [
        {
          name: 'Vikavolt', id: 738, types: ['bug', 'electric'],
          description: 'Vikavolt é um besouro devastador com mandíbulas que disparam raios elétricos. Ele manobra no ar como um jato de combate e nunca erra o alvo.',
          weaknesses: ['fire', 'rock']
        },
        {
          name: 'Incineroar', id: 727, types: ['fire', 'dark'],
          description: 'Incineroar é um lutador heel que se inspira no wrestling profissional. Ele ignora ordens para se exibir para a plateia e seus golpes flamejantes são espetaculares.',
          weaknesses: ['water', 'ground', 'rock', 'fighting', 'fairy']
        },
        {
          name: 'Crabominable', id: 740, types: ['fighting', 'ice'],
          description: 'Crabominable é um yeti caranguejo que vive em picos nevados. Seus socos congelantes podem desencadear avalanches que destroem montanhas inteiras.',
          weaknesses: ['fire', 'psychic', 'flying', 'fairy', 'steel']
        },
        {
          name: 'Golisopod', id: 768, types: ['bug', 'water'],
          description: 'Golisopod é um guerreiro blindado que vive por um código de honra. Suas garras afiadas como espadas podem cortar qualquer defesa e ele nunca recua de um duelo.',
          weaknesses: ['electric', 'grass', 'flying', 'rock']
        },
        {
          name: 'Turtonator', id: 776, types: ['fire', 'dragon'],
          description: 'Turtonator é um tanque vivente. Ele usa sua concha como armadilha explosiva e, quando inimigos atacam, ele detona suas espinhas com força devastadora.',
          weaknesses: ['ground', 'rock', 'dragon']
        },
        {
          name: 'Mudsdale', id: 750, types: ['ground'],
          description: 'Mudsdale é um cavalo de tração com patas revestidas de lama que endurece como cimento. Um único coice pode demolir um caminhão sem esforço.',
          weaknesses: ['water', 'grass', 'ice']
        }
      ]
    },
    Paldea: {
      color: '#E0C068',
      pokemons: [
        {
          name: 'Inteleon', id: 818, types: ['water'],
          description: 'Inteleon é o espião supremo do mundo Pokemon. Ele usa suas membranas para planar e dispara tiros de água letais de seus dedos com a precisão de um sniper.',
          weaknesses: ['electric', 'grass']
        },
        {
          name: 'Corviknight', id: 823, types: ['flying', 'steel'],
          description: 'Corviknight é o senhor dos céus noturnos. Suas asas negras e armadura de aço o tornam imponente e invencível. Dizem que os que veem sua sombra são amaldiçoados.',
          weaknesses: ['fire', 'electric']
        },
        {
          name: 'Toxtricity', id: 849, types: ['electric', 'poison'],
          description: 'Toxtricity é um punk roqueiro que gera eletricidade com seu veneno ácido. Ele toca riffs agressivos que libera ondas de choque tóxicas pelo ar.',
          weaknesses: ['ground', 'psychic']
        },
        {
          name: 'Obstagoon', id: 862, types: ['dark', 'normal'],
          description: 'Obstagoon evoluiu e se tornou extremamente rebelde. Ele cruza os braços e desafia qualquer um para uma luta, usando sua voz estridente para atordoar inimigos.',
          weaknesses: ['fighting', 'bug', 'fairy']
        },
        {
          name: 'Urshifu', id: 892, types: ['fighting', 'dark'],
          description: 'Urshifu é um mestre das artes marciais que vive para a batalha. Estilo Fluxo Imparável nunca recua; Estilo Golpe Rápido é implacável e indefensável.',
          weaknesses: ['fighting', 'flying', 'fairy']
        },
        {
          name: 'Ursaluna', id: 901, types: ['ground', 'normal'],
          description: 'Ursaluna atravessa pântanos lamacentos com sua força colossal. Sua pelagem encharcada de lama é armadura natural e suas garras podem escavar caminhos na terra.',
          weaknesses: ['water', 'grass', 'ice', 'fighting']
        }
      ]
    }
  };

  // ========== ESTADO ==========
  let currentRegion = 'Kanto';
  let currentIndex = 0;

  // ========== DOM ==========
  const regionsBar = document.getElementById('regionsBar');
  const pokemonId = document.getElementById('pokemonId');
  const pokemonImage = document.getElementById('pokemonImage');
  const pokemonCounter = document.getElementById('pokemonCounter');
  const pokemonName = document.getElementById('pokemonName');
  const pokemonTypes = document.getElementById('pokemonTypes');
  const pokemonDesc = document.getElementById('pokemonDesc');
  const pokemonWeaknesses = document.getElementById('pokemonWeaknesses');
  const pokeDots = document.getElementById('pokeDots');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const regionTitle = document.getElementById('regionTitle');

  // ========== FUNÇÕES ==========
  function buildRegionsBar() {
    regionsBar.innerHTML = '';
    Object.keys(regionData).forEach(region => {
      const btn = document.createElement('button');
      btn.className = 'region-btn' + (region === currentRegion ? ' active' : '');
      btn.textContent = region;
      btn.setAttribute('aria-label', `Região ${region}`);
      btn.addEventListener('click', () => {
        currentRegion = region;
        currentIndex = 0;
        updateAll();
      });
      regionsBar.appendChild(btn);
    });
  }

  function updatePokemonDisplay() {
    const region = regionData[currentRegion];
    const pokemon = region.pokemons[currentIndex];

    pokemonId.textContent = `#${String(pokemon.id).padStart(3, '0')}`;

    pokemonImage.classList.add('switching');
    setTimeout(() => {
      pokemonImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
      pokemonImage.alt = pokemon.name;
      pokemonImage.classList.remove('switching');
    }, 250);

    pokemonCounter.textContent = `${currentIndex + 1} / ${region.pokemons.length}`;

    pokemonName.textContent = pokemon.name;
    pokemonName.classList.remove('fade-in');
    void pokemonName.offsetWidth;
    pokemonName.classList.add('fade-in');

    pokemonTypes.innerHTML = '';
    pokemon.types.forEach(type => {
      const badge = document.createElement('span');
      badge.className = `type-badge ${typeColors[type]}`;
      badge.textContent = type.toUpperCase();
      pokemonTypes.appendChild(badge);
    });

    pokemonDesc.textContent = pokemon.description;
    pokemonDesc.classList.remove('fade-in');
    void pokemonDesc.offsetWidth;
    pokemonDesc.classList.add('fade-in');

    pokemonWeaknesses.innerHTML = '';
    pokemon.weaknesses.forEach(weakness => {
      const badge = document.createElement('span');
      badge.className = `weakness-badge ${typeColors[weakness]}`;
      badge.textContent = weakness.toUpperCase();
      pokemonWeaknesses.appendChild(badge);
    });

    updateDots();
    regionTitle.textContent = currentRegion;
  }

  function updateDots() {
    const region = regionData[currentRegion];
    pokeDots.innerHTML = '';
    region.pokemons.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = 'poke-dot' + (idx === currentIndex ? ' active' : '');
      dot.addEventListener('click', () => {
        currentIndex = idx;
        updatePokemonDisplay();
      });
      pokeDots.appendChild(dot);
    });
  }

  function updateRegionButtons() {
    const btns = regionsBar.querySelectorAll('.region-btn');
    btns.forEach(btn => {
      btn.classList.toggle('active', btn.textContent === currentRegion);
    });
  }

  function updateAll() {
    updateRegionButtons();
    updatePokemonDisplay();
  }

  nextBtn.addEventListener('click', () => {
    const region = regionData[currentRegion];
    currentIndex = (currentIndex + 1) % region.pokemons.length;
    updatePokemonDisplay();
  });

  prevBtn.addEventListener('click', () => {
    const region = regionData[currentRegion];
    currentIndex = (currentIndex - 1 + region.pokemons.length) % region.pokemons.length;
    updatePokemonDisplay();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextBtn.click();
    else if (e.key === 'ArrowLeft') prevBtn.click();
  });

  function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#00e676', '#00b0ff', '#F08030', '#F85888', '#78C850', '#705898', '#E0C068'];
    for (let i = 0; i < 25; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 6 + 2;
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.background = color;
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      container.appendChild(particle);
    }
  }

  // ========== INICIALIZAÇÃO ==========
  buildRegionsBar();
  updatePokemonDisplay();
  createParticles();