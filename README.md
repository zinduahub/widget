# @zindua/widget

Lightweight React and Next.js wrapper for [Zindua Maker HQ](https://zinduahub.ke/maker-hq) — the free embeddable feedback board, public roadmap and changelog widget built for Kenyan and East African makers.

## What you get

- Floating feedback button with an unread **What's New** changelog dot
- Hosted public roadmap at `https://zinduahub.ke/products/<your-slug>/roadmap`
- Automated weekly changelogs from GitHub commits via webhook
- Works in Next.js App Router, Vite, Remix and plain HTML

## Usage (Next.js / React)

```tsx
import { ZinduaWidget } from "@zindua/widget";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <ZinduaWidget
          product="your-zindua-slug"
          label="Feedback"
          position="bottom-right"
        />
      </body>
    </html>
  );
}
```

## Plain HTML (zero install)

```html
<script
  src="https://zinduahub.ke/widget.js"
  data-product="your-zindua-slug"
  data-label="Feedback"
  data-position="bottom-right"
  async
></script>
```

## Launch on Zindua

Claim your product page and configure your widget for free at [zinduahub.ke/maker-hq](https://zinduahub.ke/maker-hq).
