# ActiveLearn UI primitives

A small, dependency-light React + TypeScript UI kit using the theme variables from your existing global `index.css`.

## Files

- `Button.tsx`
- `IconButton.tsx`
- `Badge.tsx`
- `Input.tsx`
- `SearchBar.tsx`
- `Avatar.tsx` (TypeScript) and `Avatar.jsx` (JavaScript)
- `Card.tsx`
- `Divider.tsx`
- `Skeleton.tsx`
- `index.ts`
- `ui.css`

## Setup

1. Copy this folder's contents into `src/components/ui/`.
2. Import the barrel from a component:

```tsx
import { Button, Card, Badge, SearchBar } from "./components/ui";
```

3. Each component imports `ui.css` itself. Your bundler should include it automatically.

## Examples

```tsx
import { Avatar, Badge, Button, Card, Input, SearchBar } from "./components/ui";

export function ComponentPreview() {
  return (
    <Card padding="lg">
      <Badge tone="success" dot>Published</Badge>
      <h2>Keep exploring.</h2>
      <Input label="Your name" placeholder="Ada Lovelace" />
      <SearchBar onSearch={query => console.log(query)} />
      <Avatar name="Ada Lovelace" />
      <Button variant="primary" size="lg">Get started</Button>
    </Card>
  );
}
```

## Theme requirements

The components expect these CSS custom properties to exist globally:

`--text`, `--text-muted`, `--background`, `--surface`, `--surface-hover`, `--border`, `--primary`, `--success`, `--warning`, `--error`, `--info`, `--focus`, and `--shadow`.

These are already present in the ActiveLearn theme CSS supplied for this project.

## Notes

- Components are intentionally unopinionated about routing and application state.
- `Button` defaults to `type="button"` to avoid accidental form submissions.
- `IconButton` requires an accessible `label`.
- `SearchBar` supports controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) usage.
- `Card` is a visual container, not automatically interactive. Use `interactive` only for hover presentation; place real links or buttons inside when interaction is needed.
