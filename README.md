# emeraldkhine.com

Personal website for Emerald Khine, published with GitHub Pages.

## How publishing works

- The site is built from `emerald-website.zip` in this repository, which holds the full site (pages, photos, PDFs).
- The files below also live as normal files in this repository, and they override the zip when the site publishes: `index.html`, `about/index.html`, `businesses/index.html`, `global/index.html`, `contact/index.html`, `sitemap.xml`, `style.css`. Edit any of them in the GitHub web editor and the site republishes automatically.
- Photos and PDFs (`images/`, `executive-profile.pdf`, `connect-qr.pdf`) live only inside the zip. To change a photo or PDF, upload a new version of the zip.
- The workflow in `.github/workflows/publish.yml` unzips the zip, layers the files above on top, removes the old Thailand page, and publishes the result.

## Notes

- Thailand is a distribution market, not a third business. Products are sold there through Lazada: https://www.lazada.co.th/tag/the-mix-by-su/
- The numbers on the homepage are read live from Facebook. Update the "Checked" month when you refresh them.
