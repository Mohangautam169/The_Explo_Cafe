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
- **Instagram / Facebook / TikTok:** paste the links into `instagram`, `facebook`, `tiktok` in the same place.
- **Menu items and prices:** in `canberra-city.html` and `fyshwick.html`, each dish is one `<li class="item">` block. Change the name, price or description there.
- **Opening hours or address:** these appear in the page header area, the location cards on `index.html`, the footer of every page and the drop-down menu. Search the files for the old text and replace it.
- **Phone numbers:** each café's number appears in the address and hours box at the top of `canberra-city.html` (`0426 545 009`) and `fyshwick.html` (`0449 560 308`), and in the footer of every page. Change both the number and its `tel:+61…` link next to it, which makes it tap-to-call.
- **Photos:** they live in `images/` (`cafe-interior.webp`, `eggs-benedict.webp`, `matcha-latte.webp`, `counter-flowers.webp`). To swap one, save a new photo with the same file name. The interior photo behind the top of the Home and Canberra City pages is set in `css/styles.css` (search for `cafe-interior`).
- **Colours and fonts:** change the variables at the top of `css/styles.css`.

## Enquiry and booking forms

The forms on `catering.html` and `bookings.html` send each message to the café the visitor chooses:

- Canberra City → navaarambh021@gmail.com
- Fyshwick → explocafe@gmail.com

You can change these in `enquiryEmails` at the top of `js/main.js`.

A website can't send email by itself. Until you connect a form service, pressing "Send" opens the visitor's own email app with the message already written, addressed to the right café. To have the form send directly instead:

1. Sign up for a free form service such as Formspree (formspree.io) or Web3Forms (web3forms.com) with each café's email address.
2. Create a form for each café and copy its form link (for Formspree it looks like `https://formspree.io/f/abcd1234`).
3. Paste the links into `formEndpoints` at the top of `js/main.js`, one for `canberra-city` and one for `fyshwick`.

After that, enquiries arrive in the café's inbox and visitors see a "Thanks, we'll be in touch" message.

## Putting it online

Upload everything in this folder (keeping the folders as they are) to the public folder of your web host, for example `public_html` on cPanel hosting. `index.html` becomes the home page of www.explocafe.com.au. Netlify, Cloudflare Pages and GitHub Pages also work: drag the folder in or connect a repository.

## Before launch

- Test on a real iPhone (Safari) and an Android phone.
- If the Fyshwick café has its own Google Maps listing, swap the "Get directions" and "Open in Google Maps" links in `fyshwick.html` for that listing's link.
