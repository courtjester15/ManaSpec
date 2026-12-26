# React phone workflows candidate

The [#31](https://github.com/courtjester15/ManaSpec/issues/31) slice builds on the market and exit workflow branch. At widths up to 820 CSS pixels, Radar, Positions, Signals, and Transactions use sortable, paginated lists. The same records, filters, and action handlers feed the desktop tables. Positions exposes trade and exit comparison actions beside Details. Transactions exposes Receipt. Mobile Details and Receipt buttons announce the printing and finish, or the sealed product context, alongside the asset name. Radar and Positions name buttons open exact single card images, matching vanilla’s card-name action.

Shared search and filter controls use consistent heights. Narrow screens get larger touch targets, wrapping names and values, visible price source and time in Radar and Positions, and detail dialogs sized to the dynamic viewport. The width cutoff keeps the tablet target in the list layout and both requested desktop targets in the table layout.

## Verification

- The 119 React tests, source policy and format checks, normal/Pages/portable/canonical builds, and 17-file Pages artifact validation passed.
- Vite reported a local preview URL. Both in-app browser tab creation attempts timed out and reset the kernel. Viewport screenshots, visual comparison with vanilla, console inspection, keyboard/focus, and the first-spec and advanced trade walkthroughs remain open. Portable output was built and checked by the automated suite.

## Static-render CI follow-up

PR #50 head `8df7685c` passed all 119 unit tests on GitHub, then failed the synthetic route renderer because `ResponsiveAssetTable` lacked a server snapshot for its media-query subscription. I reproduced the same exception from that head’s source changes in an isolated Windows build. The fix supplies a desktop fallback for static rendering. Client rendering still reads the actual 820 px media query and subscribes to changes. [Failed GitHub run](https://github.com/courtjester15/ManaSpec/actions/runs/46812412271) · [React external-store documentation](https://react.dev/reference/react/useSyncExternalStore)

The source and format checks, all 119 tests, synthetic route/receipt render check, vanilla storage/valuation/finish checks, all four React builds and the 17-file Pages artifact check passed locally with the fix. The in-app preview timed out during tab creation. Browser layout, viewport changes, keyboard/focus and trade walkthroughs remain open.

## Installability

GitHub Pages supports HTTPS. Chromium install promotion can use a manifest with an app name, display mode, deployment-relative start URL, and 192 px and 512 px icons. Coordinate its identity and scope across the Pages candidate and future canonical route with [#32](https://github.com/courtjester15/ManaSpec/issues/32). The candidate works as an ordinary site. [GitHub Pages HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https), [MDN installability requirements](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)
