# Property Post Maker

A simple property-post generator built for the Mani Group Claude intern assignment.

## Features
- Exactly 4 user inputs:
  - Property & Type
  - Location
  - Price
  - Highlights
- Live designed property-card preview
- Automatic Mani Group Realty branding
- Automatic contact line
- Applicant name displayed in the tool
- One-click PNG sample-post download
- Responsive layout

## Run locally

Option 1: open `index.html` directly in a browser.

Option 2:
```bash
python -m http.server 5500
```
Then visit `http://localhost:5500`.

## Personalize before submission

Open `script.js` and change:
```js
const OWNER_NAME = "Thirumala";
const CONTACT_NUMBER = "+91 98765 43210";
```

Also replace the visible "Thirumala" text in `index.html` if your applicant name is different.

## Deploy

### Vercel
1. Create a new GitHub repository and upload these files.
2. Import the repository in Vercel.
3. Framework preset: Other.
4. Deploy.

### Netlify
Drag the project folder into Netlify Drop or connect the GitHub repository.

## Claude Code recording

For the required 1-minute recording, open the folder in a terminal and run Claude Code. Ask Claude to inspect and improve the project. For example:

> Review this Property Post Maker assignment. Confirm it has exactly four user fields, automatic branding and contact information, a responsive designed post preview, a sample-post PNG download, and my name visible in the tool. Make one useful improvement to the UI and explain what you changed.

Record the terminal and browser while Claude makes the improvement, then show the final page working.

## Suggested sample data

- Property & Type: 4 BHK Luxury Villa
- Location: Sushant Golf City, Lucknow
- Price: ₹2.5 Cr onwards
- Highlights: 3000 sq.ft · Corner plot · Ready to move
