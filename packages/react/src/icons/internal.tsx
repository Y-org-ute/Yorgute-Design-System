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
