# Publications Content

Place your publication PDFs and images here.

## File Structure

```
public/publications/
  ├── paper-id.pdf          # PDF of the paper
  ├── paper-id-figure.png   # Key figure or diagram from paper
  └── ...
```

## How to Add a Publication

1. **Add PDF and image** (optional) to this folder
2. **Update `data/content.ts`** with publication details:

```typescript
{
  id: "paper-id",
  title: "Your Paper Title",
  authors: ["Author 1", "Utkarsh Anand", "Author 3"],
  venue: "Conference Name (ACRONYM) or Journal Name",
  year: 2025,
  type: "conference", // or "journal", "preprint", "workshop"
  abstract: "Your paper abstract goes here...",
  pdf: "/publications/paper-id.pdf",
  arxiv: "https://arxiv.org/abs/...",  // optional
  image: "/publications/paper-id-figure.png"  // optional
}
```

The publication will automatically appear on the `/publications` page!

