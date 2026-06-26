# Setup Guide: Shiva Multitex 3D Experience

Welcome! This guide explains how to customize and run your luxury 3D textile website. 
We have designed this website so that you do **not** need to touch any complex code or 3D programs to make everyday edits.

Everything is explained in simple language. Let's get started!

---

## 1. How to Change Text

All the text on the website is located in one folder: `/src/content/`.

To change any text, open the corresponding file, find the words inside the quotation marks (like `"Change this text"`), and replace them with your own words.

*   **Main Header (Hero Area):** Open [hero.ts](file:///d:/Shiva%20multi%20tex/src/content/hero.ts) and edit the text fields.
*   **Fabric Specifications & Details:** Open [products.ts](file:///d:/Shiva%20multi%20tex/src/content/products.ts) and edit the names, categories, or descriptions.
*   **Company Metrics & QC Timelines:** Open [company.ts](file:///d:/Shiva%20multi%20tex/src/content/company.ts) and edit the numbers (like `"25+"`) and step descriptions.
*   **Contact Information & Form Labels:** Open [contact.ts](file:///d:/Shiva%20multi%20tex/src/content/contact.ts) and edit the text.

---

## 2. How to Change Fabric Images

We have placed high-quality fabric close-up macro images in `/public/images/`.

If you want to swap a fabric image with your own:
1. Save your new image in `.png` format.
2. Give it one of these exact names:
   * `canvas_duck_macro.png`
   * `recycled_cotton_macro.png`
   * `obsidian_black_macro.png`
3. Drag and drop your new image into `/public/images/` to overwrite the existing file.

---

## 3. How to Add or Edit Products

If you want to add a new product or edit existing ones:
1. Open [products.ts](file:///d:/Shiva%20multi%20tex/src/content/products.ts).
2. Look at the list inside the brackets: `export const productsContent = [ ... ]`.
3. To add a new one, copy one of the blocks (from `{` to `}`) and paste it below. Change the details:
   * `id`: Give it a unique name (like `"new-canvas-fabric"`) using only lowercase letters and dashes.
   * `colorHex`: Change the color of the 3D swatch. Use a hex color code (like `"#D9C3B0"` for sand, or `"#FFFFFF"` for white).
   * Modify the technical specifications.

---

## 4. How to Edit the WhatsApp Number

To change where messages are sent when users click "Speak With Textile Specialist":
1. Open [contact.ts](file:///d:/Shiva%20multi%20tex/src/content/contact.ts).
2. Find the `whatsapp` section near the top.
3. Edit the `phone` line:
   ```typescript
   phone: "919000000000",
   ```
   **Important:** Include your country code first, and do NOT include any spaces, dashes, or the `+` sign. For example, use `15551234567` for a USA number.
4. You can also edit the `directMessage` text, which is the message that will pre-fill on the user's phone when they open the chat.

---

## 5. How to Edit Inquiry Forms

Currently, the inquiry forms simulate a connection and display a beautiful gold confetti burst upon successful submission.

To connect this form to your real CRM or email provider (like Web3Forms, Formspree, or HubSpot):
1. Open [LeadForm.tsx](file:///d:/Shiva%20multi%20tex/src/components/ui/LeadForm.tsx).
2. Find the `handleSubmit` function.
3. Replace the simulated loading delay with a standard `fetch` call pointing to your form handler URL.
   Example:
   ```typescript
   const response = await fetch("https://api.web3forms.com/submit", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify({
       access_key: "YOUR_ACCESS_KEY_HERE",
       ...formData
     })
   });
   ```

---

## 6. How to Deploy to the Web

We recommend deploying to **Vercel** because it supports Next.js out of the box and is extremely fast.

### Option A: Using the Vercel Git Integration (Recommended)
1. Push your code to GitHub, GitLab, or Bitbucket.
2. Sign in to [Vercel](https://vercel.com).
3. Click "New Project" and import your repository.
4. Click **Deploy**. Vercel will automatically compile, optimize, and launch your 3D website.

### Option B: Deploying from your Command Line
1. Open your terminal at the root directory of this project.
2. Run: `npx vercel`
3. Follow the simple prompts to link your account and deploy.

---

## 7. How to Replace Background Videos (If Added)

We currently use high-performance, real-time 3D rendering for all background fabric animations rather than heavy video files. This keeps the site loading instantly (under 2 seconds) and helps achieve a 95+ Lighthouse Score.

If you ever wish to embed a background loop video:
1. Place your video (compressed as `.mp4` or `.webm`) inside `/public/videos/`.
2. Reference the video tag in [page.tsx](file:///d:/Shiva%20multi%20tex/src/app/page.tsx) behind your DOM containers.

---

## 8. How to Change Website Colors

The colors are defined in the global design sheet:
1. Open [globals.css](file:///d:/Shiva%20multi%20tex/src/app/globals.css).
2. Look at the `@theme` block near the top:
   ```css
   @theme {
     --color-brand-obsidian: #0A0A0A;    /* Main background */
     --color-brand-champagne: #E5D3B3;   /* Light gold accent */
     --color-brand-gold: #C5A880;        /* Strong gold accent */
     --color-brand-platinum: #F4F4F6;    /* Light text color */
   }
   ```
3. Change the hex color codes to your brand's specific palette. The entire website's visual theme will instantly update.

---

## 9. How to Change the Logo

The logo uses premium modern typography to render "SHIVA MULTITEX" cleanly without slow-loading image assets.

To change the logo text or use an image/SVG logo:
1. Open [Header.tsx](file:///d:/Shiva%20multi%20tex/src/components/ui/Header.tsx).
2. Look for the Logo section:
   ```typescript
   {/* Brand Logo */}
   <a href="#" className="flex flex-col">
     <span className="font-serif text-lg md:text-xl tracking-[0.25em] text-brand-platinum font-bold leading-none">
       SHIVA
     </span>
     <span className="font-sans text-[9px] tracking-[0.45em] text-brand-gold mt-1 leading-none">
       MULTITEX
     </span>
   </a>
   ```
3. You can edit the text inside the `<span>` tags, or replace this block with an `<img>` tag pointing to your SVG logo (e.g. `<img src="/images/my_logo.svg" className="h-8" alt="Logo" />`).
