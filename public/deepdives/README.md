# Deep Dives Content

Place your markdown files here. Each deep dive should have its own `.md` file.

## Example

For a deep dive with id `my-deep-dive`, create a file `my-deep-dive.md` here, then reference it in `data/content.ts`:

```typescript
{
  id: "my-deep-dive",
  title: "My Deep Dive Title",
  description: "Short description",
  date: "2024-12-28",
  tags: ["Tag1", "Tag2"],
  github: "https://github.com/...",  // optional
  youtubeId: "videoId",              // optional
  markdown: "/deepdives/my-deep-dive.md"
}
```

Your markdown files will be automatically rendered with nice styling!

