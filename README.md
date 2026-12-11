# Namya Shah — AI/ML Portfolio

A React + TypeScript + Three.js portfolio packaged as a **Streamlit custom component** and deployed on **Streamlit Community Cloud**. No Vercel/Netlify: the Vite build is committed to the repo and served by Streamlit.

```
streamlit_app.py            Python entry point (renders the component, handles the contact form)
portfolio_component/        Component declaration + committed frontend build (frontend/build)
portfolio_frontend/         React/Vite source (Tailwind v4, R3F + Drei, Motion)
  src/data/portfolio.ts     ← ALL site content: edit here
  public/resume/            ← put Namya_Shah_Resume.pdf here
  public/images/            ← real project screenshots (set `image` in portfolio.ts)
backend/services, utils     SMTP email sending + server-side validation
.streamlit/                 Theme config + secrets example
```

## How it works
- `declare_component(path=portfolio_component/frontend/build)` serves the bundle. The frontend speaks the Components v1 message protocol (`hooks/useStreamlit.ts`).
- CSS in `streamlit_app.py` hides Streamlit chrome and pins the component iframe to the full viewport, so the site scrolls inside it like a normal website (fixed nav, scroll-spy, 100svh hero all work).
- Contact form: React validates → `setComponentValue({type:"contact", id, payload})` → Python re-validates, rate-limits (3/session), sends via SMTP using `st.secrets` → result returned to React as an argument. Credentials never reach the browser.
- Project detail pages use hash routes (`#/project/<slug>`).
- The 3D network is lazy-loaded; there's a static fallback without WebGL, and `prefers-reduced-motion` freezes 3D motion and disables reveal animations.

## 1. Local setup
Requirements: Python 3.10+, Node 20+.
```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cd portfolio_frontend && npm install && npm run build && cd ..
streamlit run streamlit_app.py
```
Open http://localhost:8501.

### Hot-reload development
```bash
cd portfolio_frontend && npm run dev                     # terminal 1 (port 5173)
PORTFOLIO_DEV=1 streamlit run streamlit_app.py           # terminal 2 (Windows: set PORTFOLIO_DEV=1)
```

### Test the component
1. Hero network renders and responds to mouse/hover. 2. Nav highlights the current section. 3. "View details" opens a project page; Back returns. 4. Submit the contact form: without secrets you'll see "The contact form isn't set up yet…" — that confirms the React → Python → React round trip. Add secrets to send real mail.

## 2. Contact form secrets
Copy `.streamlit/secrets.toml.example` → `.streamlit/secrets.toml` and fill it in. For Gmail, enable 2-Step Verification and create an App Password. `secrets.toml` is git-ignored.

## 3. Push to GitHub
**Always run `npm run build` before committing** — Streamlit Cloud doesn't run Node; it serves the committed `portfolio_component/frontend/build`.
```bash
git init && git add . && git commit -m "Portfolio"
git branch -M main && git remote add origin https://github.com/Namyashah/namya-portfolio.git
git push -u origin main
```

## 4. Deploy on Streamlit Community Cloud
1. share.streamlit.io → **Create app** → pick the repo, branch `main`, main file `streamlit_app.py`.
2. **Advanced settings → Secrets**: paste the `[smtp]` block from your local secrets file.
3. Deploy. Optionally set a custom subdomain, e.g. `namyashah.streamlit.app`.

## 5. Before going live
Fill the `TODO`s in `src/data/portfolio.ts` (email, LinkedIn), replace the timeline placeholders, add the resume PDF, then rebuild and push.

## Troubleshooting
- **Blank page / "Component not found"** — the build folder is missing or wasn't committed. Run `npm run build`, check `portfolio_component/frontend/build/index.html` exists, push.
- **404s for JS/CSS** — `base: "./"` must stay in `vite.config.ts`.
- **Changes not showing on Cloud** — you edited source but didn't rebuild; rebuild, commit, push, then "Reboot app".
- **Component only fills part of the screen** — Streamlit changed its DOM; update the iframe selector in the `<style>` block of `streamlit_app.py`.
- **Email fails** — check secrets formatting, App Password, and that the host/port allow STARTTLS (587).
- **`npm install` errors** — delete `node_modules` and `package-lock.json`, reinstall with Node 20+.
