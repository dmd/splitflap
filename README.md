# Flipclack

A split-flap display for the browser. Feed it JSON, it clacks.

<img src="screenshot.png" alt="Flipclack screenshot" width="70%" />

## Usage

Serve `index.html` and put your data in `data.json`. Pages auto-advance every 8 seconds after the clacking finishes, and the JSON is reloaded after a full cycle. Arrow keys or the PREV/NEXT buttons navigate manually.

## Data Format

```json
{
  "columns": [
    { "key": "time", "width": 7, "header": "TIME" },
    { "key": "name", "width": 20, "header": "NAME" },
    { "key": "ok", "width": 2, "header": "OK", "type": "boolean" }
  ],
  "categories": ["SECTION A", "SECTION B"],
  "pages": [
    {
      "title": "Page One",
      "data": {
        "SECTION A": [{ "time": " 8:00a", "name": "Example", "ok": true }],
        "SECTION B": [{ "time": " 9:30a", "name": "Another thing", "ok": false }]
      }
    },
    {
      "title": "Page Two",
      "data": {
        "SECTION A": [{ "time": "10:00a", "name": "Something else", "ok": true }],
        "SECTION B": [{ "time": "11:15a", "name": "Last one", "ok": null }]
      }
    }
  ]
}
```

- **columns**: Column definitions with key, display width, header text, and optional `"type": "boolean"` for checkmark/X rendering.
- **categories**: Named sections displayed top-to-bottom on each page.
- **pages**: Ordered list of pages to cycle through. Each page has a title and data keyed by category name.


> [!NOTE]
> The initials in the example data.json are all randomized. No PHI here!
