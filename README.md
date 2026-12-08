# NOORPA Corporate Website

A responsive, multi-page static website built with HTML, CSS and vanilla JavaScript.

## Pages
- index.html — Home
- about.html — About NOORPA
- harbourpro.html — HarbourPro product overview
- ocean-intelligence.html — Ocean intelligence and PFZ
- technology.html — Technology
- team.html — Our team
- contact.html — Contact

## Before publishing
1. The exact supplied blue-and-gold emblem is used from `assets/images/noorpa-official-logo.png` in the header and favicon. The NOORPA wordmark is displayed beside the emblem as live text; the image file itself is unchanged.
2. The official phone (+91 9092444221), email (contact@noorpa.com), registered office address, CIN (U62020TN2026PTC199054) and incorporation date (12 October 2026) are populated on the website.
3. The four proposed director names appear on the Our Team page without photographs and are clearly marked subject to confirmation of official appointments.
4. Review all HarbourPro module descriptions. They are presented as proposed product scope, not claims that every module is already live.
5. Add approved product screenshots and company imagery if available.

## Test locally
Open `index.html` in a browser. For a local web server, run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Deploy with Cloudflare Pages (Git integration)
1. Create a GitHub repository and upload the contents of this folder (the files inside the folder, not an extra enclosing folder).
2. In Cloudflare Dashboard, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Framework preset: None. Build command: leave blank. Build output directory: `/` (or the repository root, depending on the Cloudflare setup screen).
5. Deploy and test the assigned `*.pages.dev` URL.
6. In the Pages project, open Custom domains and add `www.noorpa.com`. Follow the exact DNS instructions Cloudflare displays.
7. Add the apex domain `noorpa.com` only after reviewing Cloudflare's instructions for the existing DNS zone.

## DNS safety
- Do not change nameservers or delete existing records blindly.
- The current GoDaddy DNS screenshot showed `@` pointing to WebsiteBuilder Site, `ocean` pointing to `152.67.164.255`, and email-related records. Preserve `ocean`, MX, SPF, DKIM, DMARC and all unrelated records.
- Before connecting the apex domain, export or screenshot the complete current DNS zone.
- Change only the specific records required by Cloudflare, and only after verifying whether the existing GoDaddy Website Builder site is still needed.
- If `www.noorpa.com` or `noorpa.com` is currently serving another product, coordinate the cutover first.

## Important limitations
- The contact form currently uses a mailto handoff, not a server-side form processor. For a production form, connect a trusted form endpoint or a Supabase Edge Function and add spam protection.
- This static corporate site does not host the HarbourPro application backend. Keep the application and Supabase project separately deployed.
- No analytics, tracking pixels or cookies are included by default.
