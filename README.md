# Razi Chai Powder – Website

Premium tea brand website built with Next.js, React, and Tailwind CSS.

## Setup

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)

## Open the website on your mobile phone

Your phone and your PC must be on the **same Wi‑Fi**.

1. On your PC, run: **`npm run dev:mobile`** (instead of `npm run dev`).
2. Find your PC’s IP address:
   - **Windows:** Open Command Prompt and run `ipconfig`. Look for **IPv4 Address** under your Wi‑Fi adapter (e.g. `192.168.1.5`).
   - Or run: `ipconfig | findstr IPv4`
3. On your phone’s browser, open: **`http://YOUR_PC_IP:3000`**  
   Example: if the IP is `192.168.1.5`, open **http://192.168.1.5:3000**
4. If it doesn’t load, allow Node/port 3000 through **Windows Firewall** when prompted, or add an inbound rule for port 3000.

## Product images (your 3 photos)

The site is set up to use your product photos. Right now it shows placeholder images because the files are not in the project yet.

To show the 3 pack photos you provided:
1. Copy those 3 image files into the folder: `public/products/`
2. Name them exactly: `50g.png`, `100g.png`, `250g.png` (one for each pack size)
3. Restart or refresh the site — your images will appear on the Products and Order pages.

Until you add them, placeholder tea images are shown. For 500g and 1kg you can add `500g.jpg` and `1kg.jpg` later, or leave the placeholders.

## Wholesale form

The contact page includes a wholesale enquiry form. To receive submissions by email:

1. Create a form at [Formspree](https://formspree.io) (or similar) and set the action URL.
2. Set the environment variable: `NEXT_PUBLIC_WHOLESALE_FORM_ENDPOINT=https://formspree.io/f/your-form-id`

Or edit `src/lib/config.ts` and set `wholesaleFormEndpoint` to your form URL.

## Razorpay (Buy Now payments)

The Order page has a "Buy Now (Pay with Razorpay)" button. To enable it:

1. Sign up at [Razorpay](https://razorpay.com) and get your **Key ID** from the dashboard.
2. Create a file `.env.local` in the project root (same folder as `package.json`).
3. Add: `NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_here`
4. Restart the dev server. The button will open Razorpay checkout with the order total in paise.

For production you will also need to verify payments (backend). This setup is client-only checkout.

## Build

- `npm run build` – production build
- `npm run start` – run production server
