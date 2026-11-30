/** Ícones internos dos componentes (não são a biblioteca de ícones do DS). Todos decorativos. */
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

export const CheckIcon = () => (<svg {...base}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const MinusIcon = () => (<svg {...base}><path d="M6 12h12" /></svg>);
export const ChevronDownIcon = () => (<svg {...base}><path d="M6 9l6 6 6-6" /></svg>);
export const ExternalIcon = () => (<svg {...base}><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" /></svg>);
/** A borracha: limpa o campo (regra do Yorgute). */
export const EraserIcon = () => (<svg {...base}><path d="M8.5 19.5 4 15a1.5 1.5 0 0 1 0-2.1L13 4a1.5 1.5 0 0 1 2.1 0L20 8.9a1.5 1.5 0 0 1 0 2.1l-8.5 8.5ZM9 9l6 6M8.5 19.5H20" /></svg>);
