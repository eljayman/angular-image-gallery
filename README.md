# Image Gallery

An Angular component built as a learning exercise. The goal is a simple gallery that lists images from URLs and lets the user remove each image with an **X** button.

## The Problem

- Render a list of images from URL strings.
- Each image has a remove control (**X**); clicking it removes that image from the gallery.

## Component Usage

```html
<image-gallery [links]="imageUrls" />
```

| Input   | Type       | Default | Description                       |
| ------- | ---------- | ------- | --------------------------------- |
| `links` | `string[]` | `[]`    | Image URLs to show in the gallery |

## Running Locally

**Development:**

```bash
npm install
npm start
```

Then open `http://localhost:4200/`.

**Production build with SSR (Express):**

```bash
npm run build
npm run serve:ssr:image-gallery
```

The Node server listens on the port in `PORT`, or **4000** by default (`http://localhost:4000/`).

## Built With

- Angular 21 (standalone components, `@for` control flow)
- Angular SSR with Express (`@angular/ssr`)
