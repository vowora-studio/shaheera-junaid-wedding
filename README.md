# Shaheera K.C & Muhammed Junaid — Wedding Invitation

A responsive, static wedding invitation website in a midnight-emerald and antique-gold Islamic luxury direction.

## Project contents

- `index.html` — page structure and invitation content
- `style.css` — responsive visual design and motion
- `script.js` — opening transition, navigation, countdown, audio, gallery lightbox, calendar and sharing
- `wedding-song.mp3` — original audio extracted from the supplied `Kendan.zip`
- `images/` — five original photographs supplied for the invitation (individual bride/groom portraits and three couple photographs)

### Included photographs

The supplied photographs are already integrated into the website:
- `images/bride.webp` — Shaheera K.C individual portrait
- `images/groom.webp` — Muhammed Junaid individual portrait
- `images/couple-1.webp`, `images/couple-2.webp`, `images/couple-3.webp` — three couple photographs

The two individual portraits appear in a dedicated “Meet the Couple” section. All five images open in a full-screen viewer when selected. Replace an image only if the replacement uses the same filename.

## Run locally in VS Code

1. Extract the project ZIP.
2. Open the `Shaheera-Junaid-Wedding` folder in VS Code.
3. Install the **Live Server** extension (or use another static local server).
4. Right-click `index.html` and choose **Open with Live Server**.
5. Test the page on a phone-sized viewport and desktop viewport.

Opening `index.html` directly may work, but a local server is recommended for consistent browser behaviour.

## Deploy free with GitHub Pages

1. Create a new public GitHub repository, e.g. `shaheera-junaid-wedding`.
2. Upload the contents of this project folder (not the enclosing ZIP).
3. Open repository **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Choose `main` and `/ (root)`, then save.
6. Wait for the published Pages URL and test the music, gallery, calendar download and share button on the deployed URL.

## Deploy free with Netlify

1. Extract the ZIP locally.
2. Sign in to Netlify and choose **Add new site → Deploy manually**.
3. Drag the complete `Shaheera-Junaid-Wedding` folder into the deploy area.
4. Netlify will publish the static website and provide a URL.
5. Test all interactive features on the live URL.

You can also connect the GitHub repository to Netlify for automatic redeployment after updates.

## Confirmed invitation details used

- Bride: Shaheera K.C
- Groom: Muhammed Junaid
- Bride's parents: Alikutty K.C & Khairunnisa C
- Bride's house: KCS House
- Groom's parents: Noor Muhammed S & Zeenath P
- Groom's house: Sheikkumthodi House
- Date: Saturday, 9 January 2027
- Time: 12:30 PM–3:00 PM IST
- Venue: Ambience Auditorium, Kashayapadi, Feroke, Kerala, India

The venue link is a Google Maps search for the supplied venue description, not a claim about verified coordinates or a street address.

## Notes

- Countdown and calendar event use 12:30 PM–3:00 PM India Standard Time.
- Background audio does not autoplay; the visitor must tap the music control.
- The calendar button downloads a standard `.ics` event.
- The share button uses the device's native share sheet when available and WhatsApp as a fallback.
- Fonts are loaded from Google Fonts; an internet connection is needed for those web fonts. System fallbacks are provided.
- The Qur'anic passage is Surah Ar-Rum 30:21. The wedding blessing is the reported du'a: “Barakallahu laka, wa baraka ‘alayka, wa jama‘a baynakuma fi khayr.”


## Version 2.0 — Cinematic Luxury Edition

This update adds a layered cinematic cover, subtle ambient geometric particles, portrait frame reveals, hover micro-interactions, animated countdown number changes, a January 2027 mini calendar highlighting the wedding date, and a music equalizer animation. It retains all supplied photographs, original audio, event details, map directions, calendar export and share controls.

Run locally by opening this folder in VS Code and using Live Server, or open `index.html` directly in a modern browser. Internet is only needed for the hosted Google Fonts; all core assets are local.

## Version 3 additions
- Background music starts when the visitor presses **Enter invitation**. This uses that tap/click as the browser's required playback gesture. If a browser or device still blocks playback, the visitor can use the music control.
- RSVP opens WhatsApp with a prepared message. No phone number or attendance data is assumed.
- Guest wishes are stored in the visitor's own browser (`localStorage`) only. They are not shared with the couple or other guests unless a real hosted backend is connected.
- Invitation QR generation works after the site is published on a public HTTPS URL. It intentionally does not generate a misleading QR for a local `file://` address.

For a production shared RSVP and guestbook, connect a backend/form service and configure its destination before publishing.
