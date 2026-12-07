# emeraldkhine.com

Personal website for Emerald Khine, published with GitHub Pages.

## How publishing works

- The text of the site (all `.html` files, `style.css`, `site.js`, `sitemap.xml`, `robots.txt`, `CNAME`) lives as normal files in this repository. Edit any of them in the GitHub web editor and the site republishes automatically.
- Photos and PDFs (`images/`, `executive-profile.pdf`, `connect-qr.pdf`) live inside `emerald-website.zip` in this repository. To change a photo or PDF, upload a new version of the zip.
- The workflow in `.github/workflows/publish.yml` unzips the photos and PDFs from the zip, then layers the text files on top, and publishes the result.

## Notes

- Thailand is a distribution market, not a third business. Products are sold there through Lazada: https://www.lazada.co.th/tag/the-mix-by-su/
- The numbers on the homepage are read live from Facebook. Update the "Checked" month when you refresh them.
