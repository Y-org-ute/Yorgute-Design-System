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
  },
};
