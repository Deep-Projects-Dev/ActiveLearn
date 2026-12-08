# ActiveLearn Footer

Copy `Footer.tsx` and `footer.css` into `src/components/navigation/`.

Add this export to `src/components/navigation/index.ts`:

```ts
export * from "./Footer";
```

Usage:

```tsx
import { Footer } from "./components/navigation";

<Footer />
```

Customise the link groups:

```tsx
<Footer
  description="A little more wonder in the world."
  groups={[
    {
      title: "Discover",
      links: [
        { label: "Explore", href: "/explore" },
        { label: "Research", href: "/research" },
      ],
    },
    {
      title: "Participate",
      links: [
        { label: "Teach", href: "/teach" },
        { label: "Community", href: "/community" },
      ],
    },
  ]}
/>
```

The component uses the theme variables from your global stylesheet. It does not assume a routing library; links use ordinary `href` values.
