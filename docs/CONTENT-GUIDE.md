# Content guide — updating the website without code

## Option A: Pages CMS (recommended)

1. Go to **https://app.pagescms.org** and sign in with the GitHub account that owns the website repository.
2. Open the repository. The left menu shows:

   | Menu item | What you can edit |
   | --- | --- |
   | Blog articles | Add, edit or draft articles |
   | Portfolio case studies | Add or edit projects |
   | Testimonials | Paste recommendations exactly as written |
   | Deals page — toolkit / curated finds | Resources and affiliate products |
   | Site settings & homepage stats | Email, social links and stats |
   | Resume | Keep it in sync with the PDF |
   | Services | The four service categories |

3. Click **Save**. This creates a Git commit, and GitHub Actions rebuilds and publishes the site in about 1–2 minutes.

> The CMS configuration lives in `.pages.yml`. It was written to match the content files but could not be tested end-to-end without your GitHub login. After your first sign-in, open one article and one JSON list (for example Testimonials) to confirm they load correctly.

### Adding a blog article

| Field | What to enter |
| --- | --- |
| Title | The article title |
| URL slug | Lowercase words joined with dashes, for example `choosing-a-cms`. This becomes `reemaroy.com/blog/choosing-a-cms/`. Never change it after publishing |
| Meta description | 120–160 characters. Appears in Google results |
| Category | One of the seven categories |
| Cover image | Upload a 1200×630 `.webp` or `.jpg`, and describe it in "Cover image description" |
| Draft | Tick to keep the article hidden until it's ready |
| Article | Write using headings (H2/H3). A table of contents is generated automatically when there are 3+ H2 headings |

### Adding a portfolio project

- Choose **Independent** for your own client work, or **Employment** for work done as an employee. Employment projects show a clear label.
- Add **verified outcomes only**. Leave figures out unless you can back them up.
- To show a project on the homepage, tick **Show on homepage**. The three lowest **Sort order** numbers appear there.

### Testimonials

Paste testimonials **exactly as written**, with the person's name and role. Tick **Show on homepage** for up to three.

### Resume

When your resume changes, update **both** the Resume entry in the CMS and the PDF. To update the PDF, upload the new file to `public/assets/reema-roy-resume.pdf` with the same filename.

## Option B: edit files directly

Every CMS field maps to a file in `src/content/` or `src/data/` (see `README.md`). Markdown articles use the same front matter shown in any existing file in `src/content/blog/`.

## Images

| Image type | Where to put it |
| --- | --- |
| Portfolio and general images | `public/images/` |
| Blog images | `public/assets/blog/img/` |

- Prefer `.webp`, about 1200px wide.
- To get responsive (smaller) versions of a new blog image, run `npm run images`, or skip this. The site falls back to the original image.

## YouTube

Videos appear automatically. The site reads the channel's public feed during each build, and a build runs every Monday plus after every content change. Nothing to edit.
