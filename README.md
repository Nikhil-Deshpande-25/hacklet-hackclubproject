# Page Stats Bookmarklet

> A harmless bookmarklet that shows word count, reading time, link count and top words for any webpage, plus a few handy page tools.

Built for [Hacklet](https://hacklet.hackclub.com/), a Hack Club YSWS about bookmarklets. It was made by a 13-year-old as a fun way to learn JavaScript.

## What It Does

Click the bookmarklet on any page and a small stats box appears in the top-right corner. It analyzes the page's text, or just the text you've selected, and reports:

- Word count
- Estimated reading time (at 230 words per minute)
- Number of links
- The 3 most common words (4+ letters)
- Page title and URL

## Features

| Button | What it does |
|---|---|
| **Copy stats** | Copies the title, word count and reading time to your clipboard |
| **Highlight links** | Highlights every link on the page in yellow |
| **Change theme** | Sets the page background to a random dark color |
| **Bigger text / Smaller text** | Changes page font size in 10% steps (minimum 50%) |
| **Close** | Removes the box and restores the original background color |

Clicking the bookmarklet again while the box is open also removes it and restores the background.

## Installation

1. Create a new bookmark in your browser (show the bookmarks bar with Ctrl/Cmd + Shift + B).
2. Name it `Page Stats`.
3. Paste the full contents of the bookmarklet code into the URL field. It starts with `javascript:`.
4. Save the bookmark.

## Usage

1. Go to any webpage.
2. Optional: select some text to analyze only that part.
3. Click the `Page Stats` bookmark.
4. Dismiss the intro alerts.
5. Use the buttons in the stats box.

## Is It Safe?

Yes. The intro alerts joke about taking over your computer, but it's only a joke. The code:

- Runs only in your browser, on the current page
- Makes no network requests and sends no data anywhere
- Doesn't read cookies, passwords or form data
- Only reads the page text, title, URL and link count

The whole thing is one readable JavaScript function in this repo, so you can check it yourself.

## Known Limitations

- Some sites with strict Content Security Policies block bookmarklets.
- The "Highlight links" and "Change theme" changes aren't undone by the Close button, except the background color. Reload the page to reset everything.
- Reading time assumes 230 words per minute.

## Built With

- Vanilla JavaScript (no libraries)

## Development

```bash
git clone https://github.com/Nikhil-Deshpande-25/hacklet-hackclubproject.git
cd hacklet-hackclubproject
```

Edit the code, then paste it into a bookmark's URL field to test it.

## License

This project is licensed under the [MIT License](https://opensource.org/license/mit). See the `LICENSE` file for details.

## Author

Made by [Nikhil Deshpande](https://github.com/Nikhil-Deshpande-25) for Hack Club's Hacklet.
