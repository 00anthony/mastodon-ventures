# Portfolio card assets

Drop real client assets in here and reference them from `lib/data.ts`.

## Logos
`public/portfolio/logos/`

Add a logo file (PNG/SVG with transparency recommended), then set it on
the matching deal in `lib/data.ts`:

```ts
{
  id: "01",
  name: "Casa Verde Restaurant Co.",
  logo: "/portfolio/logos/casa-verde.png",
  ...
}
```

Leave `logo` unset and the card falls back to a generated monogram
placeholder (see `components/DealLogo.tsx`) — safe to ship without real
logos while you're waiting on client approval to use their marks.

## Background images
`public/portfolio/backgrounds/`

Add a photo (a texture, storefront, dish — anything on-brand), then set it
on the matching deal:

```ts
{
  id: "01",
  name: "Casa Verde Restaurant Co.",
  backgroundImage: "/portfolio/backgrounds/casa-verde.jpg",
  ...
}
```

It renders at low opacity (~9%, ~16% on hover) behind the card content
with a gradient scrim on top, so text stays fully legible regardless of
the image. Leave unset and the card falls back to a subtle pinstripe
texture instead.
