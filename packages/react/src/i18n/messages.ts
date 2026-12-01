/** Textos de interface dos componentes. Nenhum componente escreve texto fixo: tudo vem daqui. */
export type YdsLocale = "pt-BR" | "en" | "es";

export type YdsMessages = {
  loading: string;
  /** Selo de crédito: "Feito com" + Yorgute DS. */
  madeWith: string;
  /** Leitor de tela, ao lado do asterisco de campo obrigatório. */
  required: string;
  /** Botão de limpar campo (a borracha). */
  clear: string;
  /** Aviso pro leitor de tela em links que abrem em outra aba. */
  opensInNewTab: string;
  /** Contador de caracteres: (usados, máximo). */
  characterCount: (used: number, max: number) => string;
  /** Botão de fechar (alerta, aviso, toast). */
  close: string;
  /** Botão de remover um chip. */
  remove: (label: string) => string;
  showMore: string;
  showLess: string;
  /** Avatares escondidos no grupo. */
  moreAvatars: (count: number) => string;
  /** Rótulo da lista completa de pessoas do AvatarGroup. */
  people: string;
  breadcrumbs: string;
  /** Botão do DatePicker que abre o seletor do sistema. */
  openPicker: string;
  pagination: string;
  previous: string;
  next: string;
  page: (n: number) => string;
  skipToContent: string;
  noResults: string;
  openList: string;
  chooseFile: string;
  orDropHere: string;
  removeFile: (name: string) => string;
  fileTooBig: (name: string, max: string) => string;
  codeChar: (i: number, n: number) => string;
  errorSummaryTitle: string;
  navigation: string;
  cancel: string;
  search: string;
  progress: string;
  showPassword: string;
  hidePassword: string;
  capsLock: string;
  increase: string;
  decrease: string;
  charactersLeft: (n: number) => string;
  charactersOver: (n: number) => string;
  day: string;
  month: string;
  year: string;
  step: (i: number, n: number) => string;
  stepDone: string;
  stepCurrent: string;
  ratingLabel: (value: string, max: number) => string;
  star: (n: number) => string;
  carousel: string;
  slide: (i: number, n: number) => string;
  previousSlide: string;
  nextSlide: string;
  /** Bolinha do Carousel que leva até um slide. */
  goToSlide: (i: number) => string;
  commandPlaceholder: string;
  commandPalette: string;
  like: string;
  likes: (n: number) => string;
  reply: string;
  replies: (n: number) => string;
  loadMore: string;
  feedEnd: string;
  edit: string;
  save: string;
  send: string;
  suggestions: string;
  zoom: string;
  cropHint: string;
  contrast: (ratio: string) => string;
  contrastPass: string;
  contrastFail: (min: string) => string;
  fixContrast: string;
  pause: string;
  play: string;
  presence: Record<"online" | "away" | "busy" | "offline" | "live", string>;
};

export const messages: Record<YdsLocale, YdsMessages> = {
  "pt-BR": {
    loading: "Carregando",
    madeWith: "Feito com",
    required: "obrigatório",
    clear: "Limpar",
    opensInNewTab: "abre em outra aba",
    characterCount: (used, max) => `${used} de ${max} caracteres`,
    close: "Fechar",
    remove: (label) => `Remover ${label}`,
    showMore: "Ver mais",
    showLess: "Ver menos",
    moreAvatars: (count) => (count === 1 ? "e mais 1 pessoa" : `e mais ${count} pessoas`),
    people: "Pessoas",
    breadcrumbs: "Você está aqui",
    openPicker: "Abrir o seletor",
    pagination: "Paginação",
    previous: "Anterior",
    next: "Próxima",
    page: (n) => `Página ${n}`,
    skipToContent: "Pular pro conteúdo",
    noResults: "Nada encontrado",
    openList: "Abrir lista",
    chooseFile: "Escolher arquivo",
    orDropHere: "ou arraste aqui",
    removeFile: (name) => `Remover ${name}`,
    fileTooBig: (name, max) => `${name} passa de ${max}`,
    codeChar: (i, n) => `Caractere ${i} de ${n}`,
    errorSummaryTitle: "Tem coisa pra arrumar",
    navigation: "Navegação",
    cancel: "Cancelar",
    search: "Buscar",
    progress: "Progresso",
    showPassword: "Mostrar senha",
    hidePassword: "Esconder senha",
    capsLock: "Caps Lock ligado",
    increase: "Aumentar",
    decrease: "Diminuir",
    charactersLeft: (n) => (n === 1 ? "Falta 1 caractere" : `Faltam ${n} caracteres`),
    charactersOver: (n) => (n === 1 ? "1 caractere a mais" : `${n} caracteres a mais`),
    day: "Dia",
    month: "Mês",
    year: "Ano",
    step: (i, n) => `Passo ${i} de ${n}`,
    stepDone: "concluído",
    stepCurrent: "atual",
    ratingLabel: (v, max) => `${v} de ${max} estrelas`,
    star: (n) => (n === 1 ? "1 estrela" : `${n} estrelas`),
    carousel: "Carrossel",
    slide: (i, n) => `${i} de ${n}`,
    previousSlide: "Anterior",
    nextSlide: "Próximo",
    goToSlide: (i) => `Ir pro slide ${i}`,
    commandPlaceholder: "Busque uma ação ou página",
    commandPalette: "Paleta de comandos",
    like: "Curtir",
    likes: (n) => (n === 1 ? "1 curtida" : `${n} curtidas`),
    reply: "Responder",
    replies: (n) => (n === 1 ? "1 resposta" : `${n} respostas`),
    loadMore: "Carregar mais",
    feedEnd: "Você viu tudo por aqui",
    edit: "Editar",
    save: "Salvar",
    send: "Enviar",
    suggestions: "Sugestões",
    zoom: "Zoom",
    cropHint: "Arraste a imagem ou use as setas pra enquadrar",
    contrast: (r) => `Contraste ${r}:1`,
    contrastPass: "passa",
    contrastFail: (min) => `precisa de ${min}:1`,
    fixContrast: "Ajustar pro mínimo",
    pause: "Pausar",
    play: "Continuar",
    presence: { online: "Online", away: "Ausente", busy: "Ocupada", offline: "Offline", live: "Ao vivo" },
  },
  en: {
    loading: "Loading",
    madeWith: "Made with",
    required: "required",
    clear: "Clear",
    opensInNewTab: "opens in a new tab",
    characterCount: (used, max) => `${used} of ${max} characters`,
    close: "Close",
    remove: (label) => `Remove ${label}`,
    showMore: "Show more",
    showLess: "Show less",
    moreAvatars: (count) => (count === 1 ? "and 1 more person" : `and ${count} more people`),
    people: "People",
    breadcrumbs: "Breadcrumb",
    openPicker: "Open picker",
    pagination: "Pagination",
    previous: "Previous",
    next: "Next",
    page: (n) => `Page ${n}`,
    skipToContent: "Skip to content",
    noResults: "No results",
    openList: "Open list",
    chooseFile: "Choose file",
    orDropHere: "or drop it here",
    removeFile: (name) => `Remove ${name}`,
    fileTooBig: (name, max) => `${name} is larger than ${max}`,
    codeChar: (i, n) => `Character ${i} of ${n}`,
    errorSummaryTitle: "There is a problem",
    navigation: "Navigation",
    cancel: "Cancel",
    search: "Search",
    progress: "Progress",
    showPassword: "Show password",
    hidePassword: "Hide password",
    capsLock: "Caps Lock is on",
    increase: "Increase",
    decrease: "Decrease",
    charactersLeft: (n) => (n === 1 ? "1 character left" : `${n} characters left`),
    charactersOver: (n) => (n === 1 ? "1 character too many" : `${n} characters too many`),
    day: "Day",
    month: "Month",
    year: "Year",
    step: (i, n) => `Step ${i} of ${n}`,
    stepDone: "completed",
    stepCurrent: "current",
    ratingLabel: (v, max) => `${v} out of ${max} stars`,
    star: (n) => (n === 1 ? "1 star" : `${n} stars`),
    carousel: "Carousel",
    slide: (i, n) => `${i} of ${n}`,
    previousSlide: "Previous",
    nextSlide: "Next",
    goToSlide: (i) => `Go to slide ${i}`,
    commandPlaceholder: "Search for an action or page",
    commandPalette: "Command palette",
    like: "Like",
    likes: (n) => (n === 1 ? "1 like" : `${n} likes`),
    reply: "Reply",
    replies: (n) => (n === 1 ? "1 reply" : `${n} replies`),
    loadMore: "Load more",
    feedEnd: "You're all caught up",
    edit: "Edit",
    save: "Save",
    send: "Send",
    suggestions: "Suggestions",
    zoom: "Zoom",
    cropHint: "Drag the image or use the arrow keys to frame it",
    contrast: (r) => `Contrast ${r}:1`,
    contrastPass: "passes",
    contrastFail: (min) => `needs ${min}:1`,
    fixContrast: "Fix to the minimum",
    pause: "Pause",
    play: "Play",
    presence: { online: "Online", away: "Away", busy: "Busy", offline: "Offline", live: "Live" },
  },
  es: {
    loading: "Cargando",
    madeWith: "Hecho con",
    required: "obligatorio",
    clear: "Borrar",
    opensInNewTab: "se abre en otra pestaña",
    characterCount: (used, max) => `${used} de ${max} caracteres`,
    close: "Cerrar",
    remove: (label) => `Quitar ${label}`,
    showMore: "Ver más",
    showLess: "Ver menos",
    moreAvatars: (count) => (count === 1 ? "y 1 persona más" : `y ${count} personas más`),
    people: "Personas",
    breadcrumbs: "Estás aquí",
    openPicker: "Abrir el selector",
    pagination: "Paginación",
    previous: "Anterior",
    next: "Siguiente",
    page: (n) => `Página ${n}`,
    skipToContent: "Saltar al contenido",
    noResults: "Nada encontrado",
    openList: "Abrir lista",
    chooseFile: "Elegir archivo",
    orDropHere: "o arrástralo aquí",
    removeFile: (name) => `Quitar ${name}`,
    fileTooBig: (name, max) => `${name} supera ${max}`,
    codeChar: (i, n) => `Carácter ${i} de ${n}`,
    errorSummaryTitle: "Hay algo que corregir",
    navigation: "Navegación",
    cancel: "Cancelar",
    search: "Buscar",
    progress: "Progreso",
    showPassword: "Mostrar contraseña",
    hidePassword: "Ocultar contraseña",
    capsLock: "Bloq Mayús activado",
    increase: "Aumentar",
    decrease: "Disminuir",
    charactersLeft: (n) => (n === 1 ? "Queda 1 carácter" : `Quedan ${n} caracteres`),
    charactersOver: (n) => (n === 1 ? "1 carácter de más" : `${n} caracteres de más`),
    day: "Día",
    month: "Mes",
    year: "Año",
    step: (i, n) => `Paso ${i} de ${n}`,
    stepDone: "completado",
    stepCurrent: "actual",
    ratingLabel: (v, max) => `${v} de ${max} estrellas`,
    star: (n) => (n === 1 ? "1 estrella" : `${n} estrellas`),
    carousel: "Carrusel",
    slide: (i, n) => `${i} de ${n}`,
    previousSlide: "Anterior",
    nextSlide: "Siguiente",
    goToSlide: (i) => `Ir a la diapositiva ${i}`,
    commandPlaceholder: "Busca una acción o página",
    commandPalette: "Paleta de comandos",
    like: "Me gusta",
    likes: (n) => (n === 1 ? "1 me gusta" : `${n} me gusta`),
    reply: "Responder",
    replies: (n) => (n === 1 ? "1 respuesta" : `${n} respuestas`),
    loadMore: "Cargar más",
    feedEnd: "Ya viste todo por aquí",
    edit: "Editar",
    save: "Guardar",
    send: "Enviar",
    suggestions: "Sugerencias",
    zoom: "Zoom",
    cropHint: "Arrastra la imagen o usa las flechas para encuadrarla",
    contrast: (r) => `Contraste ${r}:1`,
    contrastPass: "cumple",
    contrastFail: (min) => `necesita ${min}:1`,
    fixContrast: "Ajustar al mínimo",
    pause: "Pausar",
    play: "Continuar",
    presence: { online: "En línea", away: "Ausente", busy: "Ocupada", offline: "Desconectada", live: "En vivo" },
  },
};
