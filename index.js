// ================================================================
// DADOS — 14 CONCEITOS
// ================================================================
const C = {
  TUKULA: {
    cor: 0xdd3300, ct: '#ff6644', pos: [0, 3.6, 0],
    nome: 'TUKULA', sub: 'Fase do Vermelho — Maturidade Plena',
    desc: 'TUKULA representa o ponto mais alto do ciclo vital — a maturidade, o poder pleno, a afirmação da força vital no mundo. É o momento em que o ser humano atinge sua máxima expressão de responsabilidade, sabedoria prática e poder social. Associado ao vermelho do sangue vital, ao sol no zênite, à liderança e à ancestralidade ativa.',
    sim: 'O vermelho (tukula) é a cor da madeira sagrada usada nos rituais de marcação do corpo. Representa a circulação da força vital entre os mundos — sangue que conecta vivos e ancestrais.',
    aut: 'Fu-Kiau, African Cosmology of the Bântu-Kôngo (1980)'
  },
  LUVEMBA: {
    cor: 0x6677bb, ct: '#c8deff', pos: [0, -3.6, 0],
    nome: 'LUVEMBA', sub: 'Fase do Branco — Transição e Ancestralidade',
    desc: 'LUVEMBA é o ponto oeste do ciclo, associado ao crepúsculo, à velhice, à morte e à transição para o mundo dos ancestrais (Mpemba). Não é fim, mas transformação: o ser atravessa Kalunga e torna-se força ancestral, continuando a influenciar os vivos. O branco é a cor dos espíritos e dos iniciados que transitam entre os mundos.',
    sim: 'Luvemba é a "hora branca" — o momento em que o sol mergulha nas águas do além. Os iniciados pintam o corpo de branco (pemba) para simbolizar a presença do mundo espiritual.',
    aut: 'Fu-Kiau, Simba Simbi: Hold Up That Which Holds You Up (1994)'
  },
  MUSONI: {
    cor: 0xe8c060, ct: '#e8c060', pos: [-4.5, 0, 0],
    nome: 'MUSONI', sub: 'Fase do Amarelo — Nascimento e Origem',
    desc: 'MUSONI é o ponto do alvorecer, do nascimento, da origem primordial. É o momento em que a força vital emerge do mundo ancestral (Mpemba) e inicia seu ciclo no mundo dos vivos. Representa a concepção, o renascimento, a aurora. No cosmograma Dikenga, ocupa o ponto leste — onde o sol nasce das águas primordiais.',
    sim: 'Musoni é o "amarelo da aurora" — a cor que precede a luz plena. Nos rituais Kongo, representa o momento de renovação da força vital, quando os ancestrais "emprestam" energia ao novo ser que nasce.',
    aut: 'Fu-Kiau, African Cosmology of the Bântu-Kôngo (1980)'
  },
  KALA: {
    cor: 0x443366, ct: '#9988cc', pos: [4.5, 0, 0],
    nome: 'KALA', sub: 'Fase do Negro — Vitalidade e Crescimento',
    desc: 'KALA é o ponto norte no ciclo, associado à noite fértil, à infância e juventude, ao crescimento da força vital no plano terrestre. O negro de Kala não é escuridão negativa — é o preto do solo fértil, da potência em desenvolvimento, da vida que cresce antes de revelar-se plenamente. É a fase de aprendizado, iniciação e acumulação de força.',
    sim: 'O negro (kala) é a cor da terra rica e fecunda. Os Bakongo pintam o corpo de preto nos rituais de iniciação para marcar a passagem pela fase de "morte simbólica" antes do renascimento iniciático.',
    aut: 'Fu-Kiau, African Cosmology of the Bântu-Kôngo (1980)'
  },
  MPEMBA: {
    cor: 0xaabbdd, ct: '#ddeeff', pos: [0, 0, -4.2],
    nome: 'MPEMBA', sub: 'O Mundo dos Ancestrais — Terra Branca',
    desc: 'MPEMBA é o mundo dos ancestrais e dos espíritos, situado "abaixo" de Kalunga — a linha das águas que separa o visível do invisível. Não é um reino da morte, mas o espelho do mundo dos vivos: um plano de existência onde os ancestrais continuam presentes, influenciando e guiando os viventes. A comunicação com Mpemba é o fundamento dos rituais Kongo.',
    sim: 'Mpemba significa literalmente "terra branca" — a argila branca (pemba/kaolin) usada ritualisticamente como substância mediadora entre os dois mundos. Quem se unge com pemba convoca a presença ancestral.',
    aut: 'Fu-Kiau, Self-Healing Power and Therapy (1991)'
  },
  DIKENGA: {
    cor: 0xe8c060, ct: '#e8c060', pos: [0, 0, 0],
    nome: 'DIKENGA', sub: 'O Cosmograma — Cruz Sagrada Kongo',
    desc: 'DIKENGA (também Tendwa Nza Kongo ou Yowa) é o cosmograma central da cosmovisão Bakongo — uma cruz circunscrita que representa o ciclo eterno de existência. O eixo vertical une o mundo dos vivos (acima) ao mundo dos ancestrais (abaixo), cruzado pelo eixo horizontal que representa o movimento do sol. É a síntese gráfica de toda a filosofia Kongo.',
    sim: 'O Dikenga é traçado ritualisticamente no chão, na água, no corpo — qualquer ato importante se ancora nele. Sua presença chegou às Américas via diáspora, sendo reconhecida em grafismos afro-brasileiros, cubanos e haitianos.',
    aut: 'Fu-Kiau (1980) / Robert Farris Thompson, Flash of the Spirit (1983)'
  },
  NSEKE: {
    cor: 0x228844, ct: '#44aa66', pos: [0, 0, 4.2],
    nome: 'NSEKE', sub: 'O Plano Terrestre — Mundo dos Vivos',
    desc: 'NSEKE representa o plano material, o mundo dos vivos (nza yayi), o território da existência encarnada. É o espaço onde a força vital (moyo) se manifesta em forma corporal, onde os seres humanos exercem sua agência, onde as comunidades constroem a vida coletiva. Nseke é a "terra do dia" — o lado visível da realidade cosmológica.',
    sim: 'Nseke é o chão sagrado onde o Dikenga é traçado nos rituais. A terra em si é mediadora: nela os mortos são sepultados e dela os vivos se alimentam. Enterrar os ancestrais é manter aberto o canal entre Nseke e Mpemba.',
    aut: 'Fu-Kiau, African Cosmology of the Bântu-Kôngo (1980)'
  },
  DIJINA: {
    cor: 0x7722aa, ct: '#bb66ff', pos: [3.2, 2.5, 2.5],
    nome: 'DIJINA', sub: 'O Nome — Identidade e Força Vital',
    desc: 'DIJINA é o nome — mas não apenas uma denominação social. Na cosmovisão Bantu-Kongo, o nome é uma substância espiritual, a primeira manifestação da força vital de um ser. Receber um nome é receber uma identidade cósmica, uma missão, uma conexão com os ancestrais. Nomear é um ato de poder: quem nomeia, participa da criação do ser nomeado.',
    sim: 'Dijina conecta-se ao conceito de "nkisi" (força espiritual concentrada): o nome funciona como um nkisi verbal, capaz de invocar ou proteger. Na tradição, revelar o nome verdadeiro a um inimigo é dar-lhe poder sobre sua força vital.',
    aut: 'Fu-Kiau (1980) / Nei Lopes, Enciclopédia Brasileira da Diáspora Africana'
  },
  KALUNGA: {
    cor: 0x0088cc, ct: '#33bbff', pos: [-3.2, 0.1, 3.2],
    nome: 'KALUNGA', sub: 'A Linha das Águas — Fronteira Cósmica',
    desc: 'KALUNGA é a linha/fronteira cosmológica que separa o mundo dos vivos (Nseke) do mundo dos ancestrais (Mpemba). Frequentemente associada às águas — rios, lagos, o oceano — Kalunga não é uma barreira intransponível, mas uma membrana permeável que os iniciados, os mortos e os espíritos atravessam nos momentos de passagem ritual. É o limiar sagrado central da cosmovisão Kongo.',
    sim: 'Kalunga aparece no Dikenga como a linha horizontal que cruza o eixo vertical. Nas tradições afro-brasileiras e afro-cubanas (Palo Monte), Kalunga é invocada como a potência das águas primordiais e do cemitério — espaço de comunicação com os mortos.',
    aut: 'Fu-Kiau (1980) / Robert Farris Thompson, Flash of the Spirit (1983)'
  },
  KADI: {
    cor: 0x880033, ct: '#cc3366', pos: [-3.5, -2.5, 2],
    nome: 'KADI', sub: 'A Lei — Justiça e Julgamento Ancestral',
    desc: 'KADI representa o princípio da lei, da justiça e do julgamento na cosmovisão Bantu-Kongo. É a força que regula as relações entre os seres, garantindo o equilíbrio cósmico e social. Kadi está associado à autoridade dos ancestrais como guardiões da ordem moral — os mortos são as testemunhas e juízes últimos das ações dos vivos.',
    sim: 'Nos rituais Kongo, o juramento sobre o cosmograma Dikenga invoca Kadi — quem quebra a palavra jurada perante o cosmos sofre a sanção dos ancestrais. Kadi conecta-se ao princípio de Maat egípcio e ao julgamento do coração.',
    aut: 'Fu-Kiau (1980) / Théophile Obenga, African Philosophy: The Pharaonic Period'
  },
  NTANGU: {
    cor: 0xff8800, ct: '#ffaa33', pos: [3.2, 3.5, -2.5],
    nome: 'NTANGU', sub: 'O Sol — Tempo e Ciclo Cósmico',
    desc: 'NTANGU é o sol — mas na cosmovisão Kongo, o sol não é apenas um astro físico: é o relógio cósmico, o metrônomo do ciclo vital. O movimento do sol — nascendo (Musoni), crescendo (Kala), chegando ao zênite (Tukula) e se pondo (Luvemba) — define as quatro fases da existência. Ntangu é, portanto, o próprio tempo como força ordenadora do universo.',
    sim: 'O sol (Ntangu) é a metáfora central do Dikenga: a trajetória solar diária é a trajetória de toda vida. Nos rituais, os movimentos em sentido horário (seguindo o sol) são de afirmação da vida; os anti-horários, de comunicação com os ancestrais.',
    aut: 'Fu-Kiau (1980) / John Mbiti, African Religions and Philosophy (1969)'
  },
  TANDU: {
    cor: 0x008888, ct: '#00cccc', pos: [-3.5, 2.5, -2.5],
    nome: 'TANDU', sub: 'A Teia — Conexão e Interdependência',
    desc: 'TANDU representa a teia de conexões que une todos os seres vivos, ancestrais e forças cósmicas no universo Bantu. Como uma teia de aranha, Tandu é a estrutura invisível de relações que sustenta o cosmos: nenhum ser existe isolado, cada um vibra na rede de interdependências que constitui a vida comunitária e cósmica.',
    sim: 'Tandu ressoa com o princípio Ubuntu — "Eu sou porque nós somos" — e com o conceito de força vital como energia que circula em rede. Nos rituais, cada objeto, palavra ou gesto reverbera em toda a teia de existências conectadas.',
    aut: 'Fu-Kiau, Simba Simbi (1994) / Placide Tempels, Bantu Philosophy (1945)'
  },
  KOLO: {
    cor: 0x5577aa, ct: '#88aadd', pos: [2.5, -3, -2.5],
    nome: 'KOLO', sub: 'O Círculo — Ciclo Eterno e Totalidade',
    desc: 'KOLO é o círculo — símbolo da totalidade, da perfeição do ciclo e da eternidade do movimento vital. No cosmograma Dikenga, o círculo que envolve a cruz representa a infinitude do ciclo existencial: não há começo absoluto nem fim absoluto, apenas a transformação contínua da força vital. Kolo é a afirmação de que a morte não quebra o ciclo — ela o completa.',
    sim: 'O círculo (Kolo) aparece nos rituais como traçado no chão, como movimento circular da dança, como disposição circular da comunidade. Em muitas tradições bantu, a aldeia é organizada em círculo para mimetizar a perfeição do cosmos e incluir os ancestrais no espaço dos vivos.',
    aut: 'Fu-Kiau (1980) / Gilbert Durand, As Estruturas Antropológicas do Imaginário'
  },
  ANCESTRALIDADE: {
    cor: 0x550077, ct: '#aa44cc', pos: [-2, -3.5, -3],
    nome: 'ANCESTRALIDADE', sub: 'Força dos Antepassados — Memória Viva',
    desc: 'ANCESTRALIDADE não é culto ao passado morto — é a afirmação de que os ancestrais são forças vivas, presentes e atuantes no cotidiano dos viventes. Na cosmovisão Bantu, os mortos não partem: atravessam Kalunga e continuam participando da vida comunitária como guardiões, conselheiros e fontes de força vital. A ancestralidade é o eixo que une gerações passadas, presentes e futuras numa única corrente de existência.',
    sim: 'A ancestralidade manifesta-se nos rituais de oferenda, nos nomes dados aos recém-nascidos, nas máscaras e nos objetos sagrados (nkisi) que condensam a força dos antepassados. Simas e Rufino a chamam de "encantaria" — a presença ativa do passado no presente.',
    aut: 'Fu-Kiau (1991) / Simas & Rufino, Fogo no Mato (2018) / Juana Elbein dos Santos, Os Nàgô e a Morte'
  }
};

// ================================================================
// CENA
// ================================================================
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x030008, 0.032);

const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 500);
camera.position.set(0, 2, 13);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.domElement.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;cursor:grab;z-index:1;';
document.body.appendChild(renderer.domElement);

// Luzes
scene.add(new THREE.AmbientLight(0x111122, 0.6));
const lR = new THREE.PointLight(0xcc2200, 2.5, 14); lR.position.set(0, 4, 0); scene.add(lR);
const lB = new THREE.PointLight(0x334488, 2, 14);   lB.position.set(0, -4, 0); scene.add(lB);
const lG = new THREE.PointLight(0xe8c060, 1.2, 10); lG.position.set(-4, 0, 0); scene.add(lG);
const lP = new THREE.PointLight(0x550077, 1.2, 10); lP.position.set(3, 2, 2);  scene.add(lP);
const lC = new THREE.PointLight(0x007799, 1, 8);    lC.position.set(-3, 0, 3); scene.add(lC);

// Estrelas
const sg = new THREE.BufferGeometry();
const sv = [];
for (let i = 0; i < 2500; i++) sv.push((Math.random() - .5) * 300, (Math.random() - .5) * 300, (Math.random() - .5) * 300);
sg.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3));
scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .15, transparent: true, opacity: .55 })));

// ================================================================
// DIKENGA — anéis, eixos, plano Kalunga
// ================================================================
const anel0 = new THREE.Mesh(
  new THREE.TorusGeometry(5.6, .04, 16, 100),
  new THREE.MeshBasicMaterial({ color: 0x998820, transparent: true, opacity: .5 })
);
scene.add(anel0);

const anel1 = new THREE.Mesh(
  new THREE.TorusGeometry(4.3, .025, 16, 100),
  new THREE.MeshBasicMaterial({ color: 0x998820, transparent: true, opacity: .2 })
);
scene.add(anel1);

// Eixo vertical (vermelho)
const ev = new THREE.Mesh(
  new THREE.CylinderGeometry(.025, .025, 7.4, 8),
  new THREE.MeshBasicMaterial({ color: 0xcc2200, transparent: true, opacity: .65 })
);
scene.add(ev);

// Eixo horizontal (azul)
const eh = new THREE.Mesh(
  new THREE.CylinderGeometry(.02, .02, 9.2, 8),
  new THREE.MeshBasicMaterial({ color: 0x4466cc, transparent: true, opacity: .45 })
);
eh.rotation.z = Math.PI / 2;
scene.add(eh);

// Eixo profundidade (verde)
const ep = new THREE.Mesh(
  new THREE.CylinderGeometry(.018, .018, 8.6, 8),
  new THREE.MeshBasicMaterial({ color: 0x228844, transparent: true, opacity: .35 })
);
ep.rotation.x = Math.PI / 2;
scene.add(ep);

// Plano Kalunga
const kp = new THREE.Mesh(
  new THREE.PlaneGeometry(12, 12),
  new THREE.MeshBasicMaterial({ color: 0x3366aa, transparent: true, opacity: .055, side: THREE.DoubleSide })
);
kp.rotation.x = Math.PI / 2;
scene.add(kp);

const kr = new THREE.Mesh(
  new THREE.TorusGeometry(5.6, .02, 8, 100),
  new THREE.MeshBasicMaterial({ color: 0x4477cc, transparent: true, opacity: .3 })
);
kr.rotation.x = Math.PI / 2;
scene.add(kr);

// ================================================================
// ESFERAS
// ================================================================
const MESHES = [];
const RAIO_BASE = 0.52;

Object.entries(C).forEach(([k, d]) => {
  const r = k === 'DIKENGA' ? 0.65 : k === 'ANCESTRALIDADE' ? 0.48 : RAIO_BASE;

  const mat = new THREE.MeshPhongMaterial({
    color: d.cor,
    emissive: d.cor,
    emissiveIntensity: 0.35,
    shininess: 90,
    transparent: true,
    opacity: 0.92
  });

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 32), mat);
  mesh.position.set(...d.pos);
  mesh.userData.key = k;
  scene.add(mesh);
  MESHES.push(mesh);

  // Halo
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(r * 1.7, 16, 16),
    new THREE.MeshBasicMaterial({ color: d.cor, transparent: true, opacity: .07, side: THREE.BackSide })
  );
  halo.position.set(...d.pos);
  scene.add(halo);

  // Linha ao centro
  if (k !== 'DIKENGA') {
    const lg = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...d.pos),
      new THREE.Vector3(0, 0, 0)
    ]);
    scene.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color: d.cor, transparent: true, opacity: .3 })));
  }

  // Partículas
  const pv = [];
  for (let i = 0; i < 25; i++) {
    const a = Math.random() * Math.PI * 2;
    const ri = r * 1.8 + Math.random() * r * .6;
    pv.push(d.pos[0] + Math.cos(a) * ri, d.pos[1] + (Math.random() - .5) * .5, d.pos[2] + Math.sin(a) * ri);
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.Float32BufferAttribute(pv, 3));
  scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: d.cor, size: .055, transparent: true, opacity: .45 })));
});

// ================================================================
// SELEÇÃO
// ================================================================
let ativo = null;

window.sel = function (k) {
  const d = C[k];
  if (!d) return;

  if (ativo) {
    const prev = MESHES.find(m => m.userData.key === ativo);
    if (prev) { prev.material.emissiveIntensity = .35; prev.scale.setScalar(1); }
  }
  ativo = k;

  const m = MESHES.find(m => m.userData.key === k);
  if (m) { m.material.emissiveIntensity = 1.3; m.scale.setScalar(1.45); }

  document.getElementById('p-nome').textContent = d.nome;
  document.getElementById('p-nome').style.color = d.ct;
  document.getElementById('p-sub').textContent = d.sub;
  document.getElementById('p-sub').style.color = d.ct;
  document.getElementById('p-div').style.color = d.ct;
  document.getElementById('p-desc').textContent = d.desc;
  document.getElementById('p-sim').textContent = d.sim;
  document.getElementById('p-sim').style.borderColor = d.ct;
  document.getElementById('p-aut').textContent = '— ' + d.aut;
};

// ================================================================
// CONTROLES — girar, zoom, clique vs drag
// ================================================================
let drag = false, mxDown = 0, myDown = 0, mxPrev = 0, myPrev = 0;
let rotX = 0, rotY = 0, tRotX = 0, tRotY = 0;
let zoom = 13, tZoom = 13;
const rc = new THREE.Raycaster();
const mv = new THREE.Vector2();
const cvs = renderer.domElement;

cvs.addEventListener('mousedown', e => {
  drag = true;
  mxDown = e.clientX; myDown = e.clientY;
  mxPrev = e.clientX; myPrev = e.clientY;
  cvs.style.cursor = 'grabbing';
});

window.addEventListener('mousemove', e => {
  if (!drag) return;
  tRotY += (e.clientX - mxPrev) * .007;
  tRotX += (e.clientY - myPrev) * .007;
  tRotX = Math.max(-Math.PI * .45, Math.min(Math.PI * .45, tRotX));
  mxPrev = e.clientX; myPrev = e.clientY;
});

window.addEventListener('mouseup', e => {
  if (!drag) return;
  drag = false;
  cvs.style.cursor = 'grab';
  const dx = Math.abs(e.clientX - mxDown), dy = Math.abs(e.clientY - myDown);
  if (dx < 5 && dy < 5) clicar(e.clientX, e.clientY);
});

cvs.addEventListener('wheel', e => {
  tZoom += e.deltaY * .015;
  tZoom = Math.max(4, Math.min(28, tZoom));
}, { passive: true });

// Touch
let tx0 = 0, ty0 = 0, tdx0 = 0, tdy0 = 0, touchDist0 = 0;

cvs.addEventListener('touchstart', e => {
  if (e.touches.length === 1) { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; tdx0 = tx0; tdy0 = ty0; }
  if (e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    touchDist0 = Math.hypot(dx, dy);
  }
}, { passive: true });

cvs.addEventListener('touchmove', e => {
  if (e.touches.length === 1) {
    tRotY += (e.touches[0].clientX - tdx0) * .007;
    tRotX += (e.touches[0].clientY - tdy0) * .007;
    tRotX = Math.max(-Math.PI * .45, Math.min(Math.PI * .45, tRotX));
    tdx0 = e.touches[0].clientX; tdy0 = e.touches[0].clientY;
  }
  if (e.touches.length === 2) {
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const dist = Math.hypot(dx, dy);
    tZoom -= (dist - touchDist0) * .04;
    tZoom = Math.max(4, Math.min(28, tZoom));
    touchDist0 = dist;
  }
  e.preventDefault();
}, { passive: false });

cvs.addEventListener('touchend', e => {
  if (e.changedTouches.length === 1) {
    const dx = Math.abs(e.changedTouches[0].clientX - tx0);
    const dy = Math.abs(e.changedTouches[0].clientY - ty0);
    if (dx < 8 && dy < 8) clicar(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
  }
});

function clicar(cx, cy) {
  mv.x = (cx / innerWidth) * 2 - 1;
  mv.y = -(cy / innerHeight) * 2 + 1;
  rc.setFromCamera(mv, camera);
  const hits = rc.intersectObjects(MESHES);
  if (hits.length > 0) sel(hits[0].object.userData.key);
}

window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ================================================================
// ANIMAÇÃO
// ================================================================
const clk = new THREE.Clock();

function loop() {
  requestAnimationFrame(loop);
  const t = clk.getElapsedTime();

  rotX += (tRotX - rotX) * .07;
  rotY += (tRotY - rotY) * .07;
  zoom += (tZoom - zoom) * .08;

  camera.position.x = Math.sin(rotY) * Math.cos(rotX) * zoom;
  camera.position.y = Math.sin(rotX) * zoom;
  camera.position.z = Math.cos(rotY) * Math.cos(rotX) * zoom;
  camera.lookAt(0, 0, 0);

  anel0.rotation.y = t * .04;
  anel0.rotation.x = Math.sin(t * .025) * .08;
  anel1.rotation.y = -t * .03;

  MESHES.forEach(m => {
    const k = m.userData.key;
    if (k === ativo) {
      m.material.emissiveIntensity = .9 + Math.sin(t * 3) * .35;
    } else {
      m.scale.setScalar(1 + Math.sin(t * 1.4 + m.position.x) * .055);
      m.material.emissiveIntensity = .28 + Math.sin(t * 1.2 + m.position.z) * .1;
    }
  });

  lR.intensity = 2 + Math.sin(t * .7) * .6;
  lB.intensity = 1.8 + Math.sin(t * .5 + 1) * .4;

  renderer.render(scene, camera);
}

loop();
setTimeout(() => sel('DIKENGA'), 400);