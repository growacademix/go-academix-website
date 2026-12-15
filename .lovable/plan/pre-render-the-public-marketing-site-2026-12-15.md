# Pre-render the public marketing site

## Goal

Make GO ACADEMIX's business name, description, contact links, Privacy Policy, Terms, and other public page content present in the HTML that automated checkers receive before JavaScript runs.

Use build-time pre-rendering, not a migration to a different framework and not a new runtime server. The current `index.html` contains an empty `#root`, and `src/main.tsx` fills it with React in the browser. The sitemap currently lists 15 public marketing URLs: seven fixed pages and eight blog posts.

This should remove the JavaScript-related obstacle, but it cannot guarantee HighLevel or carrier approval; their review can also depend on the submitted URL, business details, consent flow, and campaign information.

## Consequences

- No intended change to the site's wording, branding, layout, routes, or interactive behavior.
- Homepage and other public content will be readable even when JavaScript is disabled. Menus, the screenshot carousel, video controls, calendar booking, and other interactive features will still require JavaScript.
- Pages become static HTML at publish time and then resume working as the same React site in the browser. There is no new per-visitor server, database, or runtime service.
- The initial HTML files will be larger because they contain the visible page content. This should make useful content available sooner rather than adding a second page load.
- The production build will take longer and will generate one HTML file per public URL. Cap generation at 100 pages, far below Lovable's 50,000-file and 3 GiB publish limits.
- Future page code must avoid reading browser-only values such as `window` or `document` during rendering. Those reads must remain inside effects or be guarded; otherwise the production build will fail before publishing.
- Static content is refreshed whenever the site is published, just as it is now. This change does not add live server-rendered data.
- CookieYes, RB2B, Google Tag Manager, consent behavior, and the separate application at `app.goacademix.com` remain unchanged.
- Search engines and other automated tools may read the content more reliably, but search rankings and HighLevel approval are not guaranteed.

## Implementation

1. Separate the existing route definitions from the browser-only router setup so the same pages can render in the browser and during the build. Preserve every current route, including `/login` and the catch-all NotFound page.
2. Add a build-only renderer using React's server renderer and React Router's static router. Render the existing components and providers rather than maintaining a second copy of the page content.
3. Update the browser entry point to attach React to pre-rendered HTML when it exists, while retaining the current client-rendered behavior for the development preview.
4. Add a production pre-render step after the normal Vite build:
   - Read public URLs from the generated sitemap so the existing sitemap remains the route source of truth.
   - Exclude `/login`, application paths, invalid blog slugs, and the catch-all route.
   - Render each current public URL and insert its markup into the built HTML's existing `#root`.
   - Write `/` as `dist/index.html` and nested pages as files such as `dist/privacy/index.html`.
   - Keep the existing head behavior unchanged in this pass; do not rewrite legal text, metadata policy, tracking scripts, or page content.
   - Keep the build-only server bundle outside the published output and remove it after generation.
5. Add focused automated checks that fail if generated HTML loses essential content:
   - Homepage includes GO ACADEMIX, the main headline, the demo link, and Privacy and Terms links.
   - Privacy includes its heading, business contact information, and the website-specific disclosures.
   - Terms and a representative blog post include their actual page content.
   - Every generated page has non-empty root content, and the page count never exceeds the cap.
6. Run the existing sitemap and login-redirect tests as well as the new checks.

## Verification

1. Build the production site and inspect the generated HTML directly, without executing JavaScript.
2. Serve the production output locally and check the homepage, Privacy, Terms, a blog post, and Book a Demo with JavaScript disabled.
3. Repeat with JavaScript enabled and confirm there are no hydration errors, duplicated content, visual shifts, or broken navigation.
4. Exercise the mobile menu, screenshot carousel and enlarged images, blog navigation, calendar embed, external email links, and `/login` redirect.
5. Confirm the sitemap remains unchanged and no application URLs are pre-rendered.
6. After publishing, resubmit the website in HighLevel and review any remaining required-fix details separately; approval cannot be verified from the website code alone.

## Rollback

Remove the production pre-render step and restore the browser-only entry point. The existing React pages and routes remain the source of truth, so rollback does not require rewriting page content.
