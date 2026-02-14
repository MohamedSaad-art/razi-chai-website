# How to show your 3 product photos on the website

You uploaded 3 pack photos (50g, 100g, 250g). Use **one** of these ways so they appear on the Products and Order pages.

---

## Option A: Copy files into the project (easiest)

1. Find your 3 product images on your PC (e.g. in **Downloads**, or where Cursor saved them when you uploaded in chat).
2. Open this folder in File Explorer:
   ```
   c:\Users\Mohamed Arshad\OneDrive\Documents\buisness website\public\products
   ```
3. Copy your 3 image files into that folder.
4. Rename them **exactly**:
   - Your 50g pack photo → **50g.png**
   - Your 100g pack photo → **100g.png**
   - Your 250g pack photo → **250g.png**
5. Save and refresh the website. Your photos will appear.

---

## Option B: Use image URLs (if photos are online)

If your photos are already on the web (e.g. you uploaded to Imgur, Google Drive, or Instagram):

1. Get a **direct image URL** for each photo (the link that ends in .png or .jpg and opens only the image).
2. In your project folder, create a file named **.env.local** (same folder as `package.json`).
3. Add these lines (replace the URLs with your real image links):

   ```
   NEXT_PUBLIC_PRODUCT_50G_IMAGE=https://your-direct-link-to-50g-photo.png
   NEXT_PUBLIC_PRODUCT_100G_IMAGE=https://your-direct-link-to-100g-photo.png
   NEXT_PUBLIC_PRODUCT_250G_IMAGE=https://your-direct-link-to-250g-photo.png
   ```

4. Restart the dev server (`npm run dev`). Your photos will load from those URLs.

---

If you can’t find the 3 files, upload them again in Cursor chat, then check your **Downloads** or the path Cursor shows after saving. Then use Option A and copy them into `public\products` with the names above.
