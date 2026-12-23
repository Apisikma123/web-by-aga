> **DRAFT — NOT APPROVED FOR EXECUTION — REQUIRES REVIEW BY QUALIFIED LEGAL COUNSEL AND AN AUTHORIZED ADULT.**  
> Summary handover checklist aligned with canonical `docs/legal/10_ACCEPTANCE_AND_HANDOVER_TEMPLATE_DRAFT.md`.

# PROJECT HANDOVER CHECKLIST (DRAFT)

- **Project Name:** `[Project Title]`
- **Production URL:** `[https://example.com]`
- **SOW Reference:** `[SOW-YYYY-XXX]`
- **Handover Date:** `[YYYY-MM-DD]`
- **14-Day Bug-Fix Window Ends:** `[YYYY-MM-DD]`

---

## 1. Domain, Hosting & Infrastructure
- [ ] Domain registered / confirmed under Client’s own registrar account.
- [ ] DNS records (A / CNAME / SSL HTTPS) verified active on production domain.
- [ ] Hosting environment (`[Cloudflare Pages / Client VPS / cPanel]`) accessible by Client.
- [ ] Temporary developer access tokens rotated or removed (`verified within 7 calendar days after handover`).

## 2. Source Code & Assets Transfer
- [ ] Complete source code repository / archive handed over (`[GitHub repo / ZIP archive]`).
- [ ] `README.md` build, environment variable, and deployment instructions verified.
- [ ] Verified media assets, custom favicon, and Open Graph preview checked.

## 3. Technical & Functional QA Sign-Off
- [ ] Desktop (`1440px`), tablet (`768px`), and mobile (`390px`) layouts checked with zero overflow.
- [ ] All navigation links, forms/brief generators, and external contact links tested.
- [ ] Metadata (`title`, `description`, `canonical`, `robots.txt`, `sitemap.xml`) verified.
- [ ] Production build passes cleanly (`tsc` / `lint` / `build`) with zero console errors.

## 4. Warranty & Post-Handover Notes
- [ ] `14`-day post-launch bug-fix window active through `[End Date]` for defects within signed SOW scope.
- [ ] Excluded items acknowledged (new features, post-launch content changes, third-party host/API outages).
