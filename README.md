# Beauty Studio: salon landing page template

A fast, mobile-first landing page for beauty salons. Plain HTML, CSS and JavaScript: no frameworks and no build step. Every business detail lives in **`config.js`**, so setting it up for a new salon takes about 15 minutes.

```
index.html          page structure (no business details, except 7 marked SEO lines)
styles.css          design
script.js           builds the page from config.js (no need to edit)
config.js           ← EDIT THIS for each client
images/             ← REPLACE these photos for each client
README.md
CLIENT_CHECKLIST.md what to collect from the salon owner
```

## Preview locally

The page only loads from a web server, so start a small one in this folder.

**Option 1: Python** (comes with most machines)
```powershell
python -m http.server 8765
```
Then open http://localhost:8765.

**Option 2: VS Code.** Install the "Live Server" extension, right-click `index.html`, then choose **Open with Live Server**.

**On your phone:** connect it to the same Wi-Fi, find your PC's IP with `ipconfig` (e.g. `192.168.1.5`), and open `http://192.168.1.5:8765`.

## Setting up for a new client

### 1. Collect the details
Use [CLIENT_CHECKLIST.md](CLIENT_CHECKLIST.md) at your first meeting.

### 2. Make a copy
Copy this whole folder (or make a new GitHub repo from it), e.g. `glow-salon-andheri`.

### 3. Edit `config.js`
Change every value: name, tagline, phone, WhatsApp, address, Maps link, hours, services, offers, social links and credit.

- **WhatsApp number:** digits only with the country code, e.g. `919876543210` (no `+`, spaces or dashes).
- **Maps link:** in Google Maps, search the salon, tap **Share**, then **Copy link**, and paste it into `mapsLink`. Put `Salon Name, full address` in `mapsQuery` for the embedded map.
- **Hours:** 24-hour format (`"10:00"`, `"20:00"`). For a closed day use `{ day: "Tuesday", open: "closed" }`.
- **Services:** set `from: true` to show "from ₹499".
- **Offers:** delete them all (`offers: []`) and the section hides itself.
- **Social:** set a link to `""` to hide its icon.
- **Booking form:** `bookingForm: true` makes "Book Now" and "Book this" open a form (service, date, time, name) that sends a neat booking message on WhatsApp. Set it to `false` for the simpler plan where those buttons go straight to WhatsApp. `slotMinutes` sets the gap between time slots, and `bookingDays` sets how many days ahead customers can book.
- **Demo label:** for a real client, set `demoNotice: ""` to remove the "Sample website" note from the footer.
- **Logo:** put the file in `/images` and set `logo: "images/logo.png"`. Leave it empty to show the name in a serif font.

### 4. Edit the 7 marked lines in `index.html`
At the top of `index.html`, between `EDIT FOR EACH CLIENT` and `END EDIT`, update the title, description, og:title and og:description. After deploying, also put the live address into og:image, og:url and canonical. WhatsApp and Facebook link previews don't run JavaScript, so these must be typed in the HTML itself.

### 5. Replace the photos
Keep the same file names, or update the names in `config.js`.

| File | Used for | Best size |
|---|---|---|
| `images/hero.jpg` | Full-screen hero background | 1600×1067, landscape, under 300 KB |
| `images/about.jpg` | About section | 1000×750 |
| `images/gallery-1.jpg` … `gallery-6.jpg` | Gallery grid (cropped square) | 900×900 |
| `images/og-image.jpg` | Preview image when the link is shared | exactly 1200×630 |

Compress photos at https://squoosh.app (JPG, quality 70–75) so the site stays fast on budget phones. Choose a darker hero photo so the white text stays readable.

> The current demo photos are free Unsplash images (https://unsplash.com/license). Replace them with the salon's real photos before going live.

### 6. Deploy to Cloudflare (free)

Cloudflare's dashboard now combines Pages into **Workers**. This repo already includes `wrangler.jsonc`, which tells Cloudflare to serve the folder as a static site. `.assetsignore` keeps the docs and git files from being published.

For a new client, change `"name"` in `wrangler.jsonc` to the client's project name, e.g. `glow-salon`.

**Option A: connect GitHub** (auto-updates when you push)
1. Push the folder to a GitHub repo.
2. In the Cloudflare dashboard, go to **Compute → Workers & Pages → Create application → From Git repository → Continue with GitHub**.
3. Pick the repo. Keep the project name the same as `"name"` in `wrangler.jsonc`. Leave **Build command** empty and keep **Deploy command** as `npx wrangler deploy`.
4. Click **Deploy**. You get a link like `https://glow-salon.<your-subdomain>.workers.dev`.

**Option B: drag and drop** (no auto-updates)
In **Workers & Pages → Create application → Upload your static files**, drag in the folder. Leave out README.md, CLIENT_CHECKLIST.md and the `.git` folder.

**After deploying:**
- Put the live URL into `siteUrl` in `config.js`. Change `og:image` in `index.html` to the full URL (e.g. `https://glow-salon.<your-subdomain>.workers.dev/images/og-image.jpg`) so previews show the photo.
- Custom domain: open the project, go to **Settings → Domains & Routes → Add → Custom domain**, and add e.g. `glowsalon.in`.
- Test the share preview by pasting the link into a WhatsApp chat.

## Features
- Booking form: customer picks service, date and time (only within opening hours, past times blocked), then it opens WhatsApp with all the details filled in
- Floating WhatsApp button with a pre-filled message, plus a "Book this" button on every service
- Sticky "Call" button on phones
- Opening hours with today highlighted and an "Open now / Closed now" badge (salon's time zone)
- Google Map embed (no API key) and a Get Directions button
- Gallery lightbox with swipe on phones
- SEO meta, Open Graph tags and `BeautySalon` JSON-LD generated from config
- Scroll animations, counters and a Ken Burns hero; all of these switch off when the visitor's phone has "reduce motion" turned on
- No libraries: just Google Fonts and the page itself
