# site/

The public pages the app and the store listings point to: the privacy policy, the terms, the community rules, how to delete an account and support, in Arabic (`ar/`) and English (`en/`), and a language chooser at `index.html`. Plain HTML, one stylesheet (`style.css`) and one small script (`app.js`) that only makes the motion: no network, no storage, no cookies, no tracker, nothing fetched from anywhere else, no web font and no image file. Every page reads whole with the script off or with reduced motion on.

**These are placeholders.** The privacy policy, the terms and the community rules carry a marked "placeholder" banner because the real text is the lawyers'. Every contact spot is the token `ADDRESS TO COME` (Arabic: `العنوان قريباً`) until Omar supplies the address, and the build's `SiteTest` keeps the token and the banner in step. **Do not publish while either is still on a page.**

To change the contact in every page at once, replace the token in `site/en` and `site/ar` (and delete the matching test line that expects it).

The home page's day slider, hours, ribbon words and diary entries are examples, and the pages say so.
