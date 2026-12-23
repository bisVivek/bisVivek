# Contributing

Fixes, new animations and ideas are welcome.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer. There is nothing to install.

```bash
git clone https://github.com/bisVivek/bisVivek.git
cd bisVivek
npx serve .
```

Open the address it prints. Opening `index.html` directly won't work, because browsers block it from loading the graphics.

## Where things are

| Path | What it is |
|---|---|
| `README.md` | The GitHub profile |
| `index.html` | The interactive page |
| `assets/` | The animated graphics, each with a light and a dark version |
| `.github/ISSUE_TEMPLATE/` | The forms visitors fill in |
| `tools/check.mjs` | The checks that run on every pull request |

## Make a change

1. For anything big, open an issue first so we can agree on it.
2. Fork the repo and create a branch.
3. Change both the light and dark versions of a graphic.
4. Run `node tools/check.mjs`.
5. Open a pull request with a screenshot or short recording.

GitHub removes scripts from profile pages, so graphics can only use CSS animation. Anything that needs a hover or a script goes in `index.html`.

Please don't change the resume, work history or project details. Those are personal.
