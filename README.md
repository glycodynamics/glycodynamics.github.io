# Biomolecular Simulation Group website

Static website for the Biomolecular Simulation Group (the Mishra lab), Department of
Biomedical Engineering, The University of Mississippi.

Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies.
Open any `.html` file in a browser, or serve the folder.

## Local preview

```bash
cd /Users/sushil/softrepo/website
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Home page: hero, research summary, about, stats, recent papers |
| `research.html` | Four research directions and methods |
| `people.html` | PI profile, education and appointments, students |
| `publications.html` | Searchable, year-filterable publication list |
| `teaching.html` | Courses and research training |
| `news.html` | Dated news items |
| `join.html` | Open positions, what we look for, contact details |
| `css/style.css` | All styling. Colors are CSS variables at the top of the file |
| `js/main.js` | Nav toggle, active-link highlighting, publication renderer |
| `js/publications.js` | Publication data (37 entries) |
| `assets/img/` | Headshot, favicon, and the four research figures (SVG) |

## Common edits

**Add a publication.** Open `js/publications.js` and add an object at the top of
the array:

```js
{
  "pmid": "12345678",
  "year": 2027,
  "journal": "J Biol Chem",
  "title": "Title without a trailing period",
  "authors": ["Smith J", "Mishra SK"],
  "doi": "10.1016/j.jbc.2027.000000",
  "volume": "303",
  "issue": "4",
  "pages": "101234",
  "preprint": false
}
```

Any author matching `Mishra S` is bolded automatically. Setting `preprint: true`
adds a "Preprint" badge. The year dropdown on the publications page builds itself
from the data, so no other file needs changing.

**Add a news item.** Copy a `<li>` block in `news.html` and put it at the top of
the list.

**Add a group member.** On `people.html`, copy a `person-card` block in the
doctoral, master's or undergraduate grid. To add a photo, drop the file in
`assets/img/` and replace the placeholder `<div class="avatar">...</div>` with
`<img src="assets/img/name.jpg" alt="Name">`.

**Change a research direction.** Each one is a `.research-item` block in
`research.html` with its own `id` and its own figure in `assets/img/`. The
matching summary card on `index.html` links to that `id`, so update both if you
rename a section. The figures are hand-written SVG, so they can be edited in a
text editor or replaced with a rendered image of the same proportions (3:2).

**Add a course.** Copy a `.course` block in `teaching.html`.

**Change colors.** Edit the variables in `:root` at the top of `css/style.css`.
`--navy` and `--red` drive almost everything.

**After editing CSS or JS, run `python3 stamp.py`.** It appends a content hash
to the `css/style.css` and `js/*.js` links on every page, so returning visitors
get the new file instead of a cached copy. GitHub serves these files with a
ten-minute cache, and without the stamp a layout change can look like it did
not deploy. Commit the stamped pages along with your edit.

**Change the navigation.** The nav markup is repeated in each HTML file. Edit the
`<nav class="nav">` block in every page, or regenerate the pages from the build
script noted below.

## How this site was generated

Page shells were generated once by a Python script that shares one header and
footer across all pages, so the markup is consistent. The script is not needed to
maintain the site: edit the HTML directly from here on.

Publication data came from PubMed (National Library of Medicine), filtered to
Dr. Mishra's authored papers and verified by affiliation and co-author.

## Content still to fill in

- Photos for the six group members; the cards use placeholder avatars.
- A CV PDF, if you want one linked from the People page.
- Google Scholar and ORCID links, which are not on the current university
  profile. Add them to the footer in each page and to the PI links on
  `people.html`.
- Research figures. The research page is text-only; a rendered structure or
  simulation snapshot per section would strengthen it.

## Deploying

The site is published with GitHub Pages from two repositories, on two
different GitHub accounts, from this one folder:

| Remote | Repository | Live at |
| --- | --- | --- |
| `origin` | `glycodynamics/glycodynamics.github.io` | https://glycodynamics.github.io |
| `lab` | `glycodyn/glycodyn.github.io` | https://glycodyn.github.io |

`origin` pushes over HTTPS using the GitHub CLI credential helper; `lab` pushes
over SSH, because the SSH key on this machine belongs to the `glycodyn`
account. To publish a change to both:

```bash
cd /Users/sushil/softrepo/website
git add -A
git commit -m "Describe the change"
git push origin main
git push lab main
```

Pages rebuilds automatically and each update is live in about a minute. If you
only want one of them, push only that remote. A
`.nojekyll` file is present so GitHub serves the files as written rather than
running them through Jekyll.

Any other static host works too. For the university's own hosting, copy the
folder contents to the web root. All links are relative, so the site also works
from a subdirectory.
