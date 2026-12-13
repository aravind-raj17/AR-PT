# Aravind Raj & Priya: Wedding Invitation Website

**Live site:** https://aravind-raj17.github.io/AR-PT/

Thursday, 11 February 2027 · Padmavathi Kalyana Mantapa, Bengaluru

The site is plain HTML, CSS and JavaScript, with no build step, hosted free on GitHub Pages.

| File | What it is |
|---|---|
| `index.html` | Page structure and the WhatsApp/social sharing preview |
| `style.css` | Look and animations |
| `script.js` | **All your details**, in the `CONFIG` block at the top |
| `assets/` | Card ornaments, the printed card, preview image, favicon |
| `tests/` | Automatic checks for the countdown and calendar links |

---

## 1. Change a detail (names, times, RSVP, phone numbers)

You can do everything in the browser. You don't need to install anything.

1. Open https://github.com/aravind-raj17/AR-PT and sign in.
2. Click **script.js**.
3. Click the **pencil icon** (✏️ "Edit this file") at the top right of the file.
4. Change the text inside the `CONFIG = { ... }` block at the top. Follow these rules:
   - Keep the quote marks: `"like this"`.
   - Keep the comma at the end of each line.
   - Write times like `"2027-02-11T07:30:00+05:30"`.
   - Leave a value as `""` to hide it.
5. Click **Commit changes…** and then **Commit changes** again.
6. Wait 1–2 minutes, then refresh the live site.

**Common edits:**

- **RSVP:** in `rsvp`, set `googleForm: "https://forms.gle/..."` and/or `whatsapp: "919876543210"`. Use the country code and digits only, with no + or spaces.
- **Contacts:** inside `contacts: [ ]`, add one line per person:
  `{ name: "Karthick", role: "Groom's brother", phone: "+91 98765 43210", whatsapp: true },`
- **Dress code:** set `dressCode: "Traditional"` on an event.
- **Exact map pin:** in Google Maps, find the venue, then tap **Share** and **Copy link**. Paste the link into `mapsLink: ""`.
- **Hashtag:** `hashtag: "#AravindWedsPriya"`
- **Hide home addresses:** `showHomeAddresses: false`

**Add photos:**

1. Open the `assets` folder.
2. Click **Add file** and then **Create new file**.
3. Type `photos/readme.txt` as the name, add any text, and commit. This creates the folder.
4. Open `assets/photos`.
5. Click **Add file** and then **Upload files**. Upload your JPGs: about 1600 px wide, under 400 KB each. You can shrink them free at https://squoosh.app.
6. Add them in `CONFIG.photos`:
   `{ src: "assets/photos/01.jpg", alt: "Engagement day" },`

**Add music:**

1. Upload an MP3 to `assets/music/`, the same way as photos.
2. Set `music: "assets/music/song.mp3"`.

Music never plays by itself. It starts when a guest taps the seal, and the round button at the bottom right mutes it.

> **Note on the sharing preview:** WhatsApp can't run JavaScript. The preview title, description and image are written in the `<meta>` lines near the top of `index.html`, not in `CONFIG`. If you change your names, the date or the site address, change those lines too.

---

## 2. Doing it yourself from scratch (for a new account or a copy)

### a. Create a free GitHub account and a repository

1. Go to https://github.com/signup and create an account. It's free.
2. Click the **+** at the top right and choose **New repository**.
3. Give it a name, e.g. `our-wedding`. Choose **Public**, which free GitHub Pages needs.
4. Click **Create repository**.

### b. Upload the files

1. On the new repository page, click **uploading an existing file**.
2. Drag in `index.html`, `style.css`, `script.js`, `.nojekyll` and the whole `assets` folder. Dragging the folder keeps its structure.
3. Click **Commit changes**.

### c. Turn on GitHub Pages and get the link

1. In the repository, open **Settings** and then **Pages** (left menu).
2. Under **Build and deployment**, set:
   - **Source** to **Deploy from a branch**
   - **Branch** to **main**
   - **Folder** to **/ (root)**
3. Click **Save**.
4. After 1–2 minutes, the page shows your link: `https://<your-username>.github.io/<repo-name>/`

### d. Custom domain (optional)

1. Buy a domain, e.g. `aravindpriya.com`, from GoDaddy, Namecheap or Hostinger.
2. In the repository, open **Settings** and then **Pages**. Under **Custom domain**, type the domain and save.
3. At your domain company's DNS settings, add:
   - Four **A** records for `@`, pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - A **CNAME** record for `www`, pointing to `aravind-raj17.github.io`.
4. Wait up to 24 hours. Then tick **Enforce HTTPS** in the Pages settings.
5. Update the `og:url` and image addresses in `index.html` to the new domain.

---

## 3. Test the WhatsApp preview before sending to everyone

1. Open https://developers.facebook.com/tools/debug/ and paste the site link.
2. Click **Debug**, then **Scrape Again**.
3. Check that the title, description and the A&P card image show.
4. Send the link to **yourself** in WhatsApp. You can use "Message yourself" or a group with only you in it.
5. Wait for the preview card to appear before you press send.

Some things to know:
- WhatsApp caches previews. If you change the image, rename it (e.g. `og-image-2.jpg`), update `index.html`, and test again.
- The preview only appears for the live https link, not for a file on your computer.

---

## 4. Checking the countdown

- **Automatic tests:** run `node tests/countdown.test.js`. They cover India, Singapore and US time zones, and the moment after the wedding.
- **See the page as it will look after the wedding:** open
  `https://aravind-raj17.github.io/AR-PT/?now=2027-02-11T08:00:00%2B05:30`
  The countdown changes to **"We're married!"**.
