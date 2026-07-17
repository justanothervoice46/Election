# Election Evidence Guide FAQ

A framework-free, single-page reference site based on the supplied FAQ manuscript. It has no tracking, cookies, external fonts, image assets, libraries, or runtime dependencies.

## Files

- `index.html` contains the page structure and complete manuscript.
- `styles.css` contains responsive, accessible, reduced-motion, and print styles.
- `script.js` provides search, clear, expand/collapse, result-count, and print behavior.
- `README.md` contains these maintenance and publishing notes.

## Preview locally

Keep all four files in the same folder, then open `index.html` in a modern browser. No local server or build step is required.

## Publish with GitHub Pages

1. Create a GitHub repository and place all four files at its top level.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the files (usually `main`), choose `/ (root)`, and save.
5. After GitHub provides the public URL, add it as the canonical URL described below.

## Edit or add FAQ entries

Each FAQ is a `<details class="faq-item">` element in `index.html`. The question belongs in its `<summary>` and the answer belongs in `<div class="answer">`. Copy an existing item to add another, update its displayed number, and update the fixed total of 39 in the short sentence above the search field. Search and result counts discover FAQ items automatically.

Only the first item has the `open` attribute, which makes it open by default.

## Update the review date

Search `index.html` for `Last reviewed:` and replace the date.

## Add the canonical production URL

In the `<head>` of `index.html`, replace the canonical placeholder comment with:

```html
<link rel="canonical" href="https://your-production-url.example/">
```

Use the final public page URL, including the trailing slash where applicable.

## Dependencies

The site uses plain HTML, CSS, and minimal vanilla JavaScript. It has no framework, package manager, build tools, or external dependencies.
