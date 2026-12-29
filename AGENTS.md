# Homebase: instructions for AI coding agents

Homebase is a personal finance web app that real people use with real money data. Several AI tools work on it, so follow these rules and keep changes small.

## The objective: read this first
**Homebase is a product that anyone can use for their own personal finances and banking.** Josh uses it too, but he is one user, not the specification. It will be free at first, with an optional monthly contribution.

Before you plan, build or review anything, check it against people who aren't Josh:
- **Any bank or lender.** Never build for a named list. Work from what the data contains, ask the person when unsure, and never save a guess about whether money came in or went out, or which account it belongs to.
- **Any situation.** No debt or a lot of it, several checking accounts, joint accounts, irregular pay, no bank sync, no AI key.
- **Any starting point.** It must make sense with no data, partial data and years of data.
- **Any comfort level.** Many people are new to budgeting, on a phone, and wary of sharing financial data.

Josh's accounts and requests are examples of a wider need. Solve the general need, then confirm it also works for his. If a request only fits one person's setup, say so and suggest the general version. Restate this objective at the top of every plan.

## Branches and publishing
- `main` is the live app: https://c8creative.github.io/Homebase/
- `beta` is the next version: https://c8creative.github.io/Homebase/beta/
- **A push to `main` or `beta` publishes to the web by itself.** Never push to either, and never merge, unless Josh says so for that specific change.
- Start from the latest `beta` on a new branch named for the tool and topic, such as `grok/bills-calendar`. Open a pull request into `beta`.
- Big new features are released to `main` with a Beta tag (`BETA_PAGES`, `.btag`). `beta` is where everything is tested first.
- One tool edits at a time. Nearly all the code is in one file, so parallel branches conflict. Pull before starting, and don't run parallel sub-agents that edit `index.html`.

## Private data
- This repository is public. Never commit bank data, balances, backups, CSV/OFX files, API keys or SimpleFIN tokens.
- Test only with the built-in demo (made-up data). Don't ask for real data or sign in to anyone's Google, bank or SimpleFIN account.
- Homebase has no server. Don't add analytics, tracking or anything that sends user data to a new place.
- Google access is limited to the app's own Drive folder (`drive.appdata`) and the basic profile. Don't add scopes.

## Code
- `index.html` holds the whole app: HTML, CSS and plain JavaScript. No framework, build step or package manager. Don't add one, split the file or reformat it without asking.
- Sections are marked with comments such as `/* ---------- payoff plan ---------- */`. Search for these.
- `S` is the app state. `render()` draws the current view through `rOverview`, `rSpending`, `rTx`, `rBills`, `rDebts`, `rPlan`, `rInvest`, `rData` and `rAccounts`.
- Reuse the helpers: `$`, `$$`, `money()`, `cents()`, `icon()`, `toast()`. Pass any user or bank text through `esc()` before putting it in HTML.
- Saved data is `cfg/main` (settings, categories, rules, bills, debts, accounts), `tx/YYYY-MM` (transactions) and `ins/YYYY-MM` (insights). Transaction amounts are negative for money out. Existing data must keep loading, so new fields are optional.
- The beta keeps separate data (the `BETA` flag, `DATA_FILE`, `IDB_NAME`). Don't merge the two stores.
- `help.html` is the user guide, `PRIVACY.md` the privacy policy, `sw.js` the offline support.
- `pdfjs/` is Mozilla's pdf.js 5.7.284 (legacy build, Apache 2.0), unchanged. It loads only when someone imports a PDF. Don't edit it or load it from another site.
- The public website is a separate repository, `c8creative/homebase-website`. `welcome/` here only forwards the old address there.

## Product decisions to keep
- Paying down debt is progress. It is never counted as spending or as over budget.
- Money put into investments is progress too. It is never counted as spending or as over budget, and the app and its AI never say what to invest in.
- Groups marked "not counted as spending" stay out of Spent and the budgets.
- Every section must be easy to reach on a phone. Josh rejected a bottom tab bar because it hid sections under "More"; the logo opens a drawer instead.
- Settings is a dialog with sections on desktop and a bottom sheet on phones.

## Design
`DESIGN.md` is the source for every UI decision. For every UI change, follow its **How to make any UI change** steps.

## Before opening a pull request
When you fix something on one page, check every other page for the same issue. Fix it there too, or list it in the pull request.
1. Serve the folder locally (`python3 -m http.server 8000`), open http://localhost:8000/?local (the `?local` matters: it turns on the web version outside github.io) and choose **Explore the demo**.
2. Check every view you touched at about 390, 820 and 1440 px wide, in light and dark, with no console errors.
3. If a calculation changed, work one month out by hand and compare it.
4. Update `help.html` if people will notice the change. Leave `APP_VER` and `APP_NEWS` alone; they change at release.
5. Test with made-up data that looks nothing like Josh's: other banks, other account types, and a new user with nothing set up.
6. In the pull request, say how the change serves the objective, what changed, what you checked and what you're unsure about.
