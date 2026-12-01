// Categorias por função de uso. Toda pasta de componente precisa estar em uma.
export const CATEGORIES: { id: string; title: string; description: string; items: string[] }[] = [
  { id: "acoes", title: "Ações", description: "Fazer alguma coisa: botões, links e atalhos.", items: ["Button", "ButtonGroup", "Link", "ToggleGroup", "Chip", "Kbd"] },
  { id: "formularios", title: "Formulários", description: "Pedir informação: campos, escolhas e validação.", items: ["Field", "Fieldset", "TextInput", "Textarea", "PasswordInput", "SearchInput", "NumberInput", "Checkbox", "Radio", "Switch", "Select", "Combobox", "DatePicker", "DateInput", "OTPInput", "FileUpload", "Slider", "Rating", "SegmentedControl", "CharacterCount", "ColorPicker", "ErrorSummary"] },
  { id: "feedback", title: "Feedback", description: "Contar o que aconteceu ou o que está acontecendo.", items: ["Alert", "Banner", "Toast", "ProgressBar", "Spinner", "Skeleton", "EmptyState", "StatusLabel", "Badge"] },
  { id: "conteudo", title: "Conteúdo", description: "Mostrar pessoas, textos, imagens e dados.", items: ["Avatar", "AvatarGroup", "Card", "Cover", "Heading", "Prose", "Icon", "Image", "List", "Table", "Tag", "Truncate"] },
  { id: "navegacao", title: "Navegação", description: "Andar pelo produto e pelo conteúdo.", items: ["Tabs", "Accordion", "Breadcrumbs", "Pagination", "NavList", "BottomNav", "Stepper", "Carousel", "ScrollArea", "SkipLink", "CommandPalette"] },
  { id: "sobreposicao", title: "Sobreposição", description: "O que abre por cima: janelas, gavetas e menus.", items: ["Dialog", "AlertDialog", "Drawer", "Popover", "Tooltip", "Menu", "ContextMenu", "HoverCard"] },
  { id: "estrutura", title: "Estrutura", description: "A casca da página e o espaço entre as coisas.", items: ["AppShell", "Header", "Footer", "SplitLayout", "Stack", "Separator", "ThemeProvider", "VisuallyHidden", "MadeWithYorgute"] },
  { id: "social", title: "Kit social", description: "O que só uma rede social de verdade precisa.", items: ["Feed", "Composer", "ReactionBar", "UserIdentity", "RelativeTime", "Notebook", "Masonry", "Marquee", "LiveIndicator", "InlineEdit", "ImageCropper"] },
];
export const categoryOf = (name: string) => CATEGORIES.find((c) => c.items.includes(name));

// Nomes no pacote antigo (packages/yorgute-ds). A busca acha por eles e a página mostra "Antes".
export const FORMERLY: Record<string, string[]> = {
  Button: ["ButtonLink"], Link: ["Hyperlink"], TextInput: ["FormInputText"], Switch: ["SwitchToggle"], Checkbox: ["CheckboxControl", "CheckboxOption"],
  Radio: ["RadioControl", "RadioOption"], Field: ["FieldLabel", "FieldHelperText", "FormPanel"], Combobox: ["Autocomplete", "Dropdown"], Menu: ["Dropdown", "Menu Dropdown"],
  SegmentedControl: ["SegmentedRadioGroup"], OTPInput: ["InputCode"], FileUpload: ["FileUploadField"], Toast: ["Snackbar", "LiveSnack"],
  StatusLabel: ["StatusPill"], Skeleton: ["SkeletonLoadingState"], Card: ["DSBox", "ContentCard"], Heading: ["HeadingContent"], Prose: ["RichTextContent"],
  Icon: ["IconRenderer"], Image: ["FallbackImage", "Thumbnail"], Truncate: ["ClampedText"], AvatarGroup: ["AvatarStack"], Cover: ["SpaceCoverHeader"],
  Breadcrumbs: ["Breadcrumb"], NavList: ["SideNavigation"], BottomNav: ["MobileNavigation"], Drawer: ["StackSheet", "Sheet"], ErrorSummary: ["ValidationSummary"],
  Spinner: ["UzumakiLoading"], Separator: ["Divider"], ReactionBar: ["InteractionBar"], UserIdentity: ["UserHandle"], Masonry: ["MasonryGrid"],
  ThemeProvider: ["ThemeToggle"], AppShell: ["PublicPageShell"], VisuallyHidden: ["ds-sr-only"], Badge: ["Counters"],
};
