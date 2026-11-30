# Migração: lote 1 · formulários

## O que juntou e o que mudou de nome

| Antes (`packages/yorgute-ds`) | Agora (`@yorgute/ds`) |
|---|---|
| `FieldLabel` + `FieldHelperText` + `ValidationSummary` (por campo) | `Field` com `label`, `description`, `error`, `success` |
| `FormInputText` | `TextInput` dentro de `Field` |
| `Textarea` | `Textarea` (agora com contador quando há `maxLength`) |
| `Select` (com `label`, `helperText`, `state`) | `Select` dentro de `Field` |
| `CheckboxControl` + `CheckboxOption` | `Checkbox` |
| `RadioControl` + `RadioOption` | `RadioGroup` + `Radio` |
| `SwitchToggle` | `Switch` |
| `Hyperlink` | `Link` |
| `ChoiceLabel` | parte interna de Checkbox, Radio e Switch |

## Antes e depois

```tsx
// Antes
<Select label="Categoria" showHelperText helperText="Escolha uma" state="error" errorText="Obrigatório" options={...} />

// Agora
<Field label="Categoria" description="Escolha uma" error="Obrigatório">
  <Select options={...} />
</Field>
```

## O que mudou de comportamento

- **Sem texto inventado.** O antigo mostrava "Label", "Helper text" e "Error text" quando nada era passado.
- **Estado vem dos fatos.** Não existe mais `state="error"`: o campo fica inválido quando há `error`, e o foco é o foco de verdade do navegador.
- **Acessibilidade ligada sozinha.** O `Field` cria o id e liga `<label for>`, `aria-describedby` (ajuda + erro), `aria-invalid`, `required` e `disabled` no campo de dentro.
- **Texto dos campos em 16px.** Os 14px de antes faziam o iPhone dar zoom ao focar. Com isso, dá pra destravar o zoom do app (pendência de acessibilidade WCAG 1.4.4).
- **Borracha pra limpar** (regra do Yorgute) já vem no `TextInput`, com rótulo "Limpar" no idioma do `YdsProvider`. Desligue com `clearable={false}`.
- **Esc tira o foco** do campo (regra do Yorgute). Desligue com `blurOnEscape={false}`.
- **Checkbox, Radio e Switch** usam o input nativo por baixo, com área de toque de 44px e `role="switch"` no Switch.
- **Select** continua nativo: abre a roda do celular e funciona com teclado sem JavaScript. Busca entre muitas opções fica pro Combobox (v1.0).
