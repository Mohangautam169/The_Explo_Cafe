# The Explo Café website

A plain website: HTML pages, one stylesheet, one small script and an images folder. It needs no database and no build step, and works on any web host.

## What's in the folder

```
index.html           Home: choose Canberra City or Fyshwick
canberra-city.html   Canberra City: address, hours, full food & drinks menu, map link
fyshwick.html        Fyshwick: hours, "menu coming soon", map link
about.html           About us
css/styles.css       All colours, fonts and layout (colours are at the top)
js/main.js           Phone menu, Locations drop-down, menu tabs, Order online button
images/              Logo files, café photos, favicon and phone home-screen icon
```

## Common edits

- **Online ordering links:** "Order online" first asks the visitor to choose Canberra City or Fyshwick. Open `js/main.js` and paste each café's ordering link into `orderLinks` at the top. A café without a link shows "Online ordering for … is coming soon." To add a future location, add one line to `orderLinks` and one to `locations`.
- **Instagram / Facebook / TikTok:** paste the links into `instagram`, `facebook`, `tiktok` in the same place.
- **Menu items and prices:** in `canberra-city.html`, each dish is one `<li class="item">` block. Change the name, price or description there.
- **Opening hours or address:** these appear in the page header area, the location cards on `index.html`, the footer of every page and the drop-down menu. Search the files for the old text and replace it.
- **Fyshwick address:** search for `Fyshwick ACT` and add the street address in front of it.
- **Photos:** they live in `images/` (`cafe-interior.webp`, `eggs-benedict.webp`, `matcha-latte.webp`, `counter-flowers.webp`). To swap one, save a new photo with the same file name. The interior photo behind the top of the Home and Canberra City pages is set in `css/styles.css` (search for `cafe-interior`).
- **Colours and fonts:** change the variables at the top of `css/styles.css`.

## Putting it online

Upload everything in this folder (keeping the folders as they are) to the public folder of your web host, for example `public_html` on cPanel hosting. `index.html` becomes the home page of www.explocafe.com.au. Netlify, Cloudflare Pages and GitHub Pages also work: drag the folder in or connect a repository.

## Before launch

- Test on a real iPhone (Safari) and an Android phone.
- Once the Fyshwick street address is confirmed, update the "Get directions" and "Open in Google Maps" links in `fyshwick.html` to point at its Google Maps listing.
