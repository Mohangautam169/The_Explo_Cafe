# The Explo Café website

A plain website: HTML pages, one stylesheet, one small script and an images folder. It needs no database and no build step, and works on any web host.

## What's in the folder

```
index.html           Home: choose Canberra City or Fyshwick
canberra-city.html   Canberra City: address, hours, phone, photos, full food & drinks menu, map link
fyshwick.html        Fyshwick: address, hours, phone, full menu, catering (email), map link
about.html           About us
catering.html        Catering & Events: what we offer, popular options, event photos, video, enquiry form
bookings.html        Bookings: booking request form and call buttons for both cafés
css/styles.css       All colours, fonts and layout (colours are at the top)
js/main.js           Phone menu, Locations drop-down, menu tabs, Order online button
images/              Logo files, café photos, favicon and phone home-screen icon
```

## Common edits

- **Online ordering links:** "Order online" first asks the visitor to choose Canberra City or Fyshwick. Open `js/main.js` and paste each café's ordering link into `orderLinks` at the top. A café without a link shows "Online ordering for … is coming soon." To add a future location, add one line to `orderLinks` and one to `locations`.
- **Instagram / Facebook / TikTok:** each café's links are in the "Follow us" section near the bottom of `canberra-city.html` and `fyshwick.html`. Change the `href="…"` of a button to update it. A new café page gets its own Follow us section the same way.
- **Menu items and prices:** in `canberra-city.html` and `fyshwick.html`, each dish is one `<li class="item">` block. Change the name, price or description there.
- **Opening hours or address:** these appear in the page header area, the location cards on `index.html`, the footer of every page and the drop-down menu. Search the files for the old text and replace it.
- **Phone numbers:** each café's number appears in the address and hours box at the top of `canberra-city.html` (`0426 545 009`) and `fyshwick.html` (`0449 560 308`), and in the footer of every page. Change both the number and its `tel:+61…` link next to it, which makes it tap-to-call.
- **Photos:** they live in `images/` (`cafe-interior.webp`, `eggs-benedict.webp`, `matcha-latte.webp`, `counter-flowers.webp`). To swap one, save a new photo with the same file name. The interior photo behind the top of the Home and Canberra City pages is set in `css/styles.css` (search for `cafe-interior`).
- **Colours and fonts:** change the variables at the top of `css/styles.css`.

## Enquiry and booking forms

The forms on `catering.html` and `bookings.html` are connected to Web3Forms (free, up to 250 enquiries a month per key). Each message goes to the café the visitor chooses:

- Canberra City → navaarambh021@gmail.com
- Fyshwick → explocafe@gmail.com

The two access keys are in `formKeys` at the top of `js/main.js`. To send a café's enquiries to a different email, create a new key for that email at web3forms.com and replace the old key there.

Notes:
- The forms only send from the live website. In a preview (for example inside Claude), sending is blocked and visitors see "Sorry, that didn't send" with the café's phone number.
- After launch, send one test from each form for each café, and check the spam folder the first time.
- If you turn on a domain restriction in the Web3Forms dashboard, add explocafe.com.au to it.

## Putting it online

Upload everything in this folder (keeping the folders as they are) to the public folder of your web host, for example `public_html` on cPanel hosting. `index.html` becomes the home page of www.explocafe.com.au. Netlify, Cloudflare Pages and GitHub Pages also work: drag the folder in or connect a repository.

## Before launch

- Test on a real iPhone (Safari) and an Android phone.
- If the Fyshwick café has its own Google Maps listing, swap the "Get directions" and "Open in Google Maps" links in `fyshwick.html` for that listing's link.
