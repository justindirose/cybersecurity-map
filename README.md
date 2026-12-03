# Cybersecurity Domain Map

An interactive, animated map of the cybersecurity field, built as a learning aid for deciding where to focus.

**Live:** https://cybersecurity-map-2026.netlify.app

- **16 domains** → **125 areas** → **600+ topics**, up to four levels deep
- Each entry has a short description; areas list related **roles**, **certifications**, and a **place to start**
- Click a node to grow its branch; drag to pan, pinch or ⌘/Ctrl + scroll to zoom
- Search across topics, roles, and certifications
- Deep links: every entry has a stable code (e.g. `SOC.2.1` → `#soc-2-1`)
- Keyboard navigation, light/dark themes, phone layout with a bottom sheet

Organized as a practitioner map, with NIST CSF 2.0, the NICE Workforce Framework, and the CyBOK knowledge areas as reference points. Content reflects the field as of mid-2026; certifications and regulations change quickly, so check current details before acting on them.

## Structure

Plain HTML, CSS, and JavaScript. No build step, no dependencies, no cookies, no analytics, and nothing is sent anywhere: the only third-party request is Google Fonts.

| File | Contents |
|------|----------|
| `index.html` | Page markup and styles |
| `app.js` | Canvas, layout and animation, detail panel, search, keyboard |
| `data-1.js` | Governance, Architecture, Identity, Network |
| `data-2.js` | Endpoint, Cloud, Application, Data |
| `data-3.js` | Security Operations, Threat Intel, Offensive, Cryptography |
| `data-4.js` | OT/ICS, Human Risk, Physical, AI/ML |

Each data file pushes domain objects onto `window.CYBER`:

```js
{ n: "Name", d: "Description", a: "CODE" /* domains only */, f: ["Govern"] /* CSF, domains only */,
  r: ["Roles"], c: ["Certs"], s: "Start here" | ["Link text", "https://…"], k: [/* children */] }
```

Leaves can use the compact form `["Name", "Description", [children?]]`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy

Hosted on Netlify as a static site at https://cybersecurity-map-2026.netlify.app. Every push to `main` redeploys; `netlify.toml` publishes the repo root with no build step and sets the security headers (a strict Content-Security-Policy with no inline scripts, framing blocked, nosniff, a tight referrer and permissions policy).
