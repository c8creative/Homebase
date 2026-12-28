# Homebase

A personal finance dashboard: spending, bills, debts, investments and trends in one place.

**Website:** https://c8creative.github.io/Homebase/welcome/ · **Open the app:** https://c8creative.github.io/Homebase/ · **Help & docs:** [help.html](https://c8creative.github.io/Homebase/help.html) · **Privacy:** [PRIVACY.md](PRIVACY.md)

It works on computers, tablets and phones, installs like an app (Chrome's install icon, Safari's File > Add to Dock, or Add to Home Screen on a phone), and works offline once it's been opened.

## Where your data lives

- **Sign in with Google (recommended):** your data is saved in a private, hidden Homebase folder in your own Google Drive. Only you can open it, and it follows you to any device where you sign in. The app asks only for its own folder and can't see your other Drive files.
- **Without an account:** everything stays in that browser on that computer and nothing is uploaded. Download a backup now and then (**Settings → Data & backups → Download**). You can switch to Google later from the account menu: **Sign in with Google** moves your budget into your Drive.

There are no ads, no tracking and no Homebase server that holds your data.

## Getting started

1. **Start my budget** sets up categories and sorting rules.
2. **Import** a PDF statement, or an Excel (.xlsx), CSV or Quicken (.qfx/.ofx) export, from any bank or card, or a Rocket Money export, or add transactions by hand. Homebase works out the file's layout, asks when it isn't sure, and shows a preview before anything is saved.
3. Add your cards and loans in **Connected accounts** to see Debts, and your bills on the Bills page.

Not sure yet? **Explore the demo** shows the app with made-up data, and **Take the tour** walks through each part.

**Link straight to the demo:** https://c8creative.github.io/Homebase/?demo. It opens in that tab only and leaves any saved budget and its theme alone. `theme` (`light` or `dark`) and `style` (`classic`, or a theme such as `stars` or `ocean`) set the demo's look, and a page name opens there: `?demo&theme=dark&style=ocean#spending`. Add `tour` to start the walkthrough: `?demo&tour`.

## Categories

Tap a transaction to change its category: search the list, or type a new name to create one. **Spending → Manage categories** lets you rename, regroup, add and delete categories and groups.

Money you lend, front for someone or pass along can stay out of your spending: turn off **Count as spending** for its group.

## Debts and the payoff plan

Loan and card payments count as progress on what you owe, not as spending: paying more than planned shows as extra payoff. **Payoff plan** compares paying the highest interest first, the smallest balance first and minimums only, with a debt-free date for each.

## Investments

Money you put away isn't counted as spending. **Investments** tracks a 401(k), IRA, brokerage account, HSA or 529 plan, with balances you enter or sync, and keeps what you put in, what your employer added and market change apart. Contributions that come out of your paycheck are estimated from your percentage and pay. Import a PDF statement to fill in the real numbers. Homebase doesn't give investment advice.

## Reports

**Reports** turns the categories you already have into something you can hand to a tax preparer, an employer or keep for yourself. Tick the categories that belong, count all of one, a percentage or single transactions, and save it as a PDF or CSV. Everything is made on your device. Reports organize your records and aren't tax advice.

## Bank sync (optional)

Link your banks through [SimpleFIN Bridge](https://beta-bridge.simplefin.org/) (about $15 a year, paid to SimpleFIN, read-only) and Homebase brings in new transactions and balances once a day. **Connected accounts** shows which accounts sync and which still need a CSV import or a balance update. Accounts that don't sync get a reminder when a new export should be ready. See [help](https://c8creative.github.io/Homebase/help.html#banksync).

## AI insights and chat (optional)

Open **Insights** at the top and choose **Connect Gemini**, or use **Settings**:

- **Google Gemini:** a key from [Google AI Studio](https://aistudio.google.com/apikey). Turn on billing for its project: on Gemini's free tier, Google may use and review what's sent.
- **OpenAI:** a key from your OpenAI API account (billed per use, separate from ChatGPT Plus).

The key is sent only to the service you pick.

## Themes

Choose light or dark, plus one of eight themes such as Snowfall, Ocean or Sunset, in **Settings → General**. Some themes move; the **Animation** switch turns that off. Money colors and charts stay the same in every theme.

## Updates

New versions are published here. You get them automatically the next time you open the app. The version number is at the bottom of the menu; choose it to see what's new. Past versions are listed under [Releases](https://github.com/c8creative/Homebase/releases).

**Homebase Beta** is the next version, for trying changes early: https://c8creative.github.io/Homebase/beta/. It keeps its own copy of your data, so it can't change your regular budget.

## Working on Homebase

- [AGENTS.md](AGENTS.md): the objective, branch rules, privacy rules and code layout, for people and AI tools.
- [DESIGN.md](DESIGN.md): the design guide for how the app looks, behaves and reads.
- To run it on your computer, serve this folder (`python3 -m http.server 8000`) and open http://localhost:8000/?local.

---

<a href="https://github.com/c8creative"><img src="c8creative.svg" width="28" align="center" alt=""></a> &nbsp;Homebase is made by [c8creative](https://github.com/c8creative).
