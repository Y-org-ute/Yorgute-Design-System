/** Ícones internos dos componentes (não são a biblioteca de ícones do DS). Todos decorativos. */
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

export const CheckIcon = () => (<svg {...base}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const MinusIcon = () => (<svg {...base}><path d="M6 12h12" /></svg>);
export const ChevronDownIcon = () => (<svg {...base}><path d="M6 9l6 6 6-6" /></svg>);
export const ExternalIcon = () => (<svg {...base}><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" /></svg>);
/** A borracha: limpa o campo (regra do Yorgute). */
export const EraserIcon = () => (<svg {...base}><path d="M8.5 19.5 4 15a1.5 1.5 0 0 1 0-2.1L13 4a1.5 1.5 0 0 1 2.1 0L20 8.9a1.5 1.5 0 0 1 0 2.1l-8.5 8.5ZM9 9l6 6M8.5 19.5H20" /></svg>);
export const InfoIcon = () => (<svg {...base}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>);
export const SuccessIcon = () => (<svg {...base}><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" /></svg>);
export const DangerIcon = () => (<svg {...base}><path d="M12 3.5 21 19H3L12 3.5Z" /><path d="M12 10v4M12 16.5h.01" /></svg>);
export const XIcon = () => (<svg {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const ChevronLeftIcon = () => (<svg {...base}><path d="M15 6l-6 6 6 6" /></svg>);
export const ChevronRightIcon = () => (<svg {...base}><path d="M9 6l6 6-6 6" /></svg>);
export const UploadIcon = () => (<svg {...base}><path d="M12 15V4M7 9l5-5 5 5M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" /></svg>);
export const CalendarIcon = () => (<svg {...base}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>);
export const ClockIcon = () => (<svg {...base}><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>);
export const SearchIcon = () => (<svg {...base}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>);
export const EyeIcon = () => (<svg {...base}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></svg>);
export const EyeOffIcon = () => (<svg {...base}><path d="M4 4l16 16M10 6.1A9.6 9.6 0 0 1 12 5.5C18 5.5 21.5 12 21.5 12a17 17 0 0 1-3 3.8M6.5 7.4C4 9.2 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></svg>);
export const PlusIcon = () => (<svg {...base}><path d="M12 5v14M5 12h14" /></svg>);
export const StarIcon = ({ filled = false }: { filled?: boolean }) => (<svg {...base} fill={filled ? "currentColor" : "none"}><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9L12 17l-5.2 2.8 1-5.9-4.3-4.2 5.9-.9z" /></svg>);
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (<svg {...base} fill={filled ? "currentColor" : "none"}><path d="M12 20s-7.5-4.6-7.5-10.1A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" /></svg>);
export const ChatIcon = () => (<svg {...base}><path d="M4.5 18.5 5.6 15A7.5 7.5 0 1 1 9 18.4Z" /></svg>);
export const PencilIcon = () => (<svg {...base}><path d="M4 20h4L19 9l-4-4L4 16v4Z" /></svg>);
export const PauseIcon = () => (<svg {...base}><path d="M9 6v12M15 6v12" /></svg>);
export const PlayIcon = () => (<svg {...base}><path d="M8 5.5v13l10-6.5Z" /></svg>);
