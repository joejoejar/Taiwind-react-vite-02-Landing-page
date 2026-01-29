# Taiwind-react-vite 02 Landing page

This repository is a copy of the landing page project.

Screenshots:

- `screenshots/fullpage.png`
- `screenshots/fullpage2.png`

Preview images:

![screenshot2](screenshots/fullpage2.png)

How to run:

```bash
cd project-folder
npm install
npm run dev
```

Setup (step-by-step)

1. Verify Node.js version (Vite requires Node >= 20.19 or >= 22.12):

```bash
node -v
```

2. (Optional) Use `nvm` to install/select a compatible Node.js version:

```bash
# install nvm if you don't have it, then:
nvm install 22.12.0
nvm use 22.12.0
```

3. Install dependencies (this recreates `node_modules` and `package-lock.json`):

```bash
cd /path/to/project-folder
npm install
```

4. For clean, reproducible installs in CI environments, use:

```bash
npm ci
```

5. Run the dev server or build/preview:

```bash
npm run dev    # start Vite dev server
npm run build  # build production files into `dist`
npm run preview # preview the built output locally
```

Notes:
- Keep `node_modules` in `.gitignore` (do not commit it). The repo already has `node_modules` ignored.
- If you removed `package-lock.json` earlier, `npm install` will recreate it; commit it if you want a lockfile.
- If installation fails, run the failing command and paste the error here and I can help troubleshoot.

