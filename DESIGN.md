# Homebase design guide

The one source for how Homebase looks, behaves and reads. Every person and AI tool follows it. If the app and this guide disagree, say so; don't pick one quietly.

**Who it's for:** anyone managing their own money, often on a phone, often new to budgeting, and wary of sharing financial data. Not one person's setup.

## Principles
1. **One app, every page.** The same thing looks, works and is named the same everywhere.
2. **Answer first.** Lead with the number or status, then the detail behind a tap.
3. **Never save a guess.** If the app isn't sure, ask one plain question.
4. **Progress, not blame.** Paying down debt is good news. Red is for real problems.
5. **Everything is easy to reach on a phone.** No hidden "More" menu.

## How to make any UI change
1. **Find** every place the pattern appears: all pages, drill-downs, dialogs, empty states and the demo.
2. **Change the shared part**, not one page. If the pattern is copied by hand, move it into a shared function first.
3. **Update this guide** in the same commit if a rule changed or a pattern was added.
4. **Report** a table with a row per page: done, already right, or not applicable. Never leave other pages "for a later pass".

A new pattern needs a reason why an existing one doesn't work. Ask Josh before adding one.

## Foundations
**Color.** Use variables only, never new hard-coded colors. Light is the default and dark must work. Chart, logo and page-icon colors may be fixed values, defined in one place (`PAL`, `HICO`).

| Meaning | Text | Fill |
|---|---|---|
| Main text / secondary text | `--ink` / `--mute` | |
| Page / card / inset | | `--bg` / `--panel` / `--panel2` |
| Action, link, toward debt | `--sky` | `--sky` |
| Money in, kept, success | `--okink` | `--okfill` |
| Spent | `--orink` | `--orfill` |
| Put into investments (bars and lines only) | | `--invest` |
| Lowest balance | `--ylink` | `--ylfill` |
| Coming deadline | `--amberink` | |
| Over budget, needs action | `--warnink` | `--pink` |

- Blue never means money in. Red never means ordinary spending or a debt payment.
- Month figures: kept is green, spent is orange, lowest balance is yellow, toward debt is blue.
- Toward debt is blue on bars and its main total. Other debt figures use normal text.
- Investing is deep indigo in light and lime in dark on bars, slices and chart lines, so color-blind people can tell it from debt blue. Its figures use normal text. Market change is never red or green: it has a + or − and isn't good or bad news.
- Red means over budget or needs action.
- Color is never the only signal: add a word, sign or icon.

**Logo.** A home plate cut by a roof line, with a "$" in the diamond below. `index.html` draws it once, as `#hb-mark`, with the name as `#hb-name`. Use those; never paste in another copy. `help.html` is a separate page, so it has its own copy: change both together.

**The logo is one color: white.** On a light page, where white would disappear, the whole logo is navy instead. No blue roof, and it never takes a theme's accent color.

| Where | Diamond and name | Roof (`--roof`) |
|---|---|---|
| Dark theme | `--ink` (white) | same |
| Light theme | `--ink` (navy) | same |
| Beta only | `--ink` | `--ylfill`, so the test app is never mistaken for the real one |

- **The name is always written "Homebase", with no "$":** beside the mark, in sentences and as the installed app's name. Beside the mark it is one color. Only the drawing in the mark has a "$".
- At 24 px and below, use the heavier cut (`icon-tab.png` and its dark and Beta versions).
- No gradients, outlines or shadows on the mark.
- App icon: all white on `#0a2540`, in light and dark mode. Browser tab icon: white in dark mode, `#0a2540` in light mode. Beta keeps its yellow roof, on a white background in light mode.

**Maker.** Homebase is a c8creative product, and it says so **once, in the footer**: of the app, the Help page and the website. Never in the menu. Phones have no app footer, so there it's at the bottom of the start screen and in Settings → Help & about, and nowhere else. The mark is `c8creative.svg`: always use that file, in its own colors, on every theme. The name is written `c8creative`, in lowercase. Homebase's own logo stays the main one.

**Type.** Hanken Grotesk. Page title: light, large. Section title: 24. Card title: 19/600. Row title: 17/600. Body: 15-16. Supporting text: 13-14. Nothing new below 12. Large figures are light weight; amounts in lists line up (`tabular-nums`).

**Shape.** Cards 18, tiles and rows 16, icon boxes 8-11, buttons fully rounded. Use an existing value, not a new one.

**Size.** Touch targets are at least 44 x 44 on phones. Check 320, 360, 390, 600, 601, 768, 820, 860, 861, 1024 and 1440 px, because layouts break between the usual sizes. No text may cross its card's edge, overlap anything, break mid-number or be cut off. Where a bigger button would look heavy, enlarge the tap area and keep the visible control smaller.

## Patterns
| Pattern | Rule | Shared part |
|---|---|---|
| Page header | Icon, title, one short line of status, then actions. **An icon-only tool sits level with the title at the right edge**, never on a row of its own; the text below keeps the full width. Only labeled buttons ("Add a bill") get a row | `.ptop`, `.dtools`, `.hh`, `.hico` |
| Card | Icon, title, quiet detail, arrow at the right edge. **Every card made with `panel()` has an icon.** Section headings, budget groups (color dot) and insights don't need one. Stores and subscriptions keep letter tiles | `panel()`, `.panel`, `.hic` |
| Card footer | Full-width row with a thin divider, a label and an arrow, at least 44 px tall, for every "show all", "see all", "open" and "more" link in a card | `.cfoot` |
| Tiles | Icon, figure, label. An arrow appears only if it opens something. Two columns until four fit. **Tiles always describe what's open:** inside a group, category or store they show that part only, for the chosen month | `.tiles`, `.tile` |
| Card heading | Title and quiet detail share one block (`.pt`). The detail drops under the title when there isn't room; the title never shrinks to make space | `panel()`, `.pt` |
| Items inside a card | **Plain icon, no box, no background.** Gray, or red or amber when it means something. Only page titles, card headings, tiles and dialog titles get a boxed icon | `.atic`, `.ibox` in rows |
| Account row | Same type icon, name and order of details on every page | `.dcard`, `.ibox` |
| Transaction row | Letter tile, store, category, amount. Money in is green with a + | `txList()`, `.tx` |
| Labels on rows | Short status only. Green good, amber soon, red act now, gray neutral | badges |
| Switch between views Two or three choices in one control. In a card heading on phones it takes its own row, split evenly | `.seg2` |
| Meter row | One line to read: **name, amount, "of" budget, then a tag only if it needs attention** ("$18.50 over"). The meter goes under it. Never stack figures on the right. Used for spending, debt and card use on every page | `rowHead()`, `barRows()`, `goodRow()`, `.rh` |
| Themes | Art for the menu and page background, with surfaces to match, in light and dark. Each theme sets its own page, card, raised, field, border and supporting-text colors, plus a matching accent (`--sky`) for links and buttons, so nothing keeps the default navy on a purple or teal page. Never change money, status or chart colors, because those carry meaning: data uses the fixed `--blue`, not `--sky`. The logo keeps its own colors. No element sits in a solid page-colored bar. Menu and page text stays at 4.5:1 or better over the art. Movement only shifts or fades whole layers, can be turned off, and stops when the device asks for less motion. Art is original and built in, with no downloads | `[data-style]`, `.fx`, `STYLES` |
| Dropdown | The app's own down arrow, 18 px, 12 px in from the right edge, in muted ink. Never the browser's arrow, which sits against the border | `select`, `.cp-b` |
| Money that came in on balance | No meter: name, amount and a green "Counted in Money in" tag | `barRows()` |
| Past months in a row | Four small bars at the right, beside the meter, with nothing else there. Every meter in a list is the same length | `.spark` |
| Your picture | A circle: the Google picture if it's on, else the first letter of the name, else the `user` icon. Never a letter from a made-up name such as "You" | `drawAv()`, `.avatar` |
| Empty state | What goes here, why it helps, and one action | `emptyArt()` |
| Month | One slim pill, 36 px tall, with no fill: the short month and year between two arrows, or on phones the month and a down arrow. The tap area is 44 px. It stays quieter than the buttons beside it | `.mon`, `.mbtn` |
| Top button with a name | Icon and label above 600 px, icon only on phones: Insights | `.aib`, `.aibl` |
| Report | What goes in on the left, the finished report on the right and always in view. On phones the report comes after the choices, and each heading shows how many are ticked and the total | `.rpg`, `rReports()` |
| Beta tag | A small tag beside the name in the menu and the page title, for a feature that's out for everyone while it's still being tested. The page ends with one line that says so and a link to report problems. Not used for small changes | `.btag`, `BETA_PAGES` |
| Statement type | A two-way switch at the top of the import window: Bank or card, Investment. It opens on the kind that fits the page. If the file looks like the other kind, ask once | `#imp-type`, `impSetType()` |
| Balance over time | One solid line for the balance and a dashed one for everything put in, so the gap is the market. Estimates are lighter, plans are dotted, and both are named in the legend. Month, Year and All, remembered for both places it appears. The figures under it are in cents and add up | `drawInv()`, `ivSeg()`, `.ivkv` |
| Dialog | Bottom sheet on phones, centered on desktop. Title left | `sheet2()`, `.cm-top` |

**Page actions**
- One filled main action per page, always with a label (`.btn.pri`).
- A second "Add" action is outlined with a label (`.btn`).
- **Import** is outlined. At 600 px and under it is icon only; above that it is icon plus "Import". That is for page toolbars. **In a row of labeled buttons** (Settings, an account's card) it is a plain "Import" button like its neighbors, at every size. Its screen reader name in toolbars is always "Import transactions". Other repeated tools (sorting rules, categories) stay icon-only, with a name for screen readers and on hover (`.iconbtn`).
- The same tool has the same icon, name and style on every page.
- Occasional actions are text only (`.btn.quiet`). Deleting uses `.btn.danger` and offers undo or a confirmation.

**Close or Cancel**
- **X** closes something you were viewing. Nothing is lost.
- **Cancel** abandons something you were filling in, and sits beside the main button. Forms have no X.
- Escape works on both. Never use a button labeled "Close".

**Icons.** Line icons from `IC` through `icon()`. One meaning each, the same in the menu, page title, tiles and cards. The percent icon is only for percentages and rates, never for a balance, income or money left over. The warning icon is only for things that need action. Bank is only for bank accounts and balances.

| Icon | One meaning |
|---|---|
| `user` | You: your settings, and your spot in the top corner when there's no name or picture |
| `info` | Extra explanation |
| `heart` | Support Homebase |
| `list` | Transactions |
| `invest` | Investments, investing |
| `flag` | Payoff plan, notes, a group of fun spending |
| `chev` | Opens or goes onward |
| `filter` | A list is filtered |
| `chat` | Insights and chat |
| `report` | Reports |
| `calc` | A tax preparer |
| `work` | An employer |
| `card` | Credit cards and card use |
| `car` | Auto loans and car costs |
| `grad` | Student loans |
| `bank` | Bank accounts and balances |
| `bag` | Spending |
| `bike` | Pay later |
| `home` | Overview, housing, bills |
| `bolt` | Utilities |
| `phone` | Phone bills |
| `shield` | Insurance |
| `check` | Done, money in, up to date, a cross-check |
| `warn` | Needs action |
| `clock` | A date or deadline |
| `repeat` | Subscriptions, scheduled payments, transfers |
| `pct` | A percentage or rate |
| `lock` | Closed or private |
| `cal` | Dates, bills, a month |
| `paypal` | PayPal |
| `apple` | Apple |
| `pause` | Canceled |
| `imp` | Import transactions |
| `net` | Net of money in and money out |
| `debt` | Debt as a whole, toward debt |
| `loan` | Loans that are not a car, student or pay-later loan |
| `data` | Where data comes from, backups |

## Website
The website, https://homebasemoney.app, has its own repository, `c8creative/homebase-website`, with its own rules in its README. `welcome/` here only forwards the old address there.
- **Links open the main app, never the separate Beta app.** The demo button starts the walkthrough in the light Classic theme (`?demo&tour&theme=light&style=classic`).
- **Every number and picture on it comes from the demo.** If the demo data or the app's look changes, the website changes the same day.
- **Install always means the main app.** Google sign-in works inside Home Screen apps on iPhone and iPad (Josh tried it, 12/27/2026), so never block it or warn against it up front. Offer the Safari steps only when a sign-in doesn't finish.

## Words
- Plain and short. No finance jargon, and explain any term that can't be avoided.
- Sentence case. Name buttons by what they do: "Import transactions", not "Import a CSV".
- One name per thing. Two cards on a page never share a title.
- Bills are only: **Autopay**, **Autopay, minimum only**, **Pay manually**.
- "Due soon" is 10 days. Never call a bill overdue; the app doesn't check payments.
- Whole dollars in summaries, cents in lists.
- **Support**, never donation, pledge, premium, upgrade or subscribe. It's voluntary and unlocks nothing.
- APR is fine. Write **Pay later**, not BNPL.

**Menu.** Every main page has the same size, weight and icon style. Something that already has a button at the top of every page isn't in the menu too. Settings, help and similar links are smaller and sit apart.

## Accessibility
- Text meets 4.5:1 contrast in both themes. Focus is always visible.
- Everything works by keyboard. Icon-only buttons have a name.
- Charts have their figures as text nearby.

## Known gaps
Remove a line when it's fixed.

## Decisions
| Date | Decision |
|---|---|
| 12/13/2026 | No bottom tab bar; the logo opens a drawer with every section |
| 12/19/2026 | Debt payments are progress, never spending |
| 12/26/2026 | One button system, and a card footer for every "show all" |
| 12/26/2026 | Viewing dialogs close with an X |
| 12/26/2026 | Fix a pattern everywhere, not on one page |
| 12/26/2026 | Import is icon-only at 600 px and under, icon plus "Import" above that, always named Import transactions |
| 12/26/2026 | X is for dialogs you view; forms use Cancel and have no X |
| 12/26/2026 | Bank is only for bank accounts and balances |
| 12/26/2026 | Boxed icons are for the parent card; items inside use plain icons |
| 12/26/2026 | Past-month bars sit beside the meter on Spending |
| 12/26/2026 | Amounts sit in line with the name, not stacked on the right |
| 12/26/2026 | Tiles inside a group, category or store cover only that part, for the chosen month |
| 12/26/2026 | Insights & chat is a full menu item, the same size and weight as the others. Replaced on 12/27/2026: it's only the button at the top |
| 12/26/2026 | Icon-only page tools (Categories, Customize) sit beside the title, not under the text |
| 12/26/2026 | Import is a plain labeled button in Settings and account cards, where the other buttons have labels |
| 12/26/2026 | Default Overview order: Needs attention, Checking balance, figures, Where it went, Credit cards last |
| 12/26/2026 | Needs attention starts closed, with its count in the heading. It stays the way the person leaves it |
| 12/26/2026 | A spending group that brings in more than it sends out counts in Money in. It never lowers Spent or hides going over budget |
| 12/26/2026 | Ask "Not paying off a loan or card balance?", not "Not a debt payment?", because it says what the money didn't do |
| 12/26/2026 | Dropdowns use the app's arrow, set in from the edge |
| 12/26/2026 | The Debts card is "Compare with your credit report", not "Credit report check", which sounds like a credit score check |
| 12/26/2026 | Themes recolor surfaces and the accent, not only the background. Meters, month bars, charts and debt totals use the fixed `--blue` |
| 12/26/2026 | The Bills, Subscriptions and Canceled buttons float with no bar behind them |
| 12/26/2026 | Eight themes plus Classic, chosen in Settings → General, under light and dark |
| 12/26/2026 | The version number sits at the bottom of the menu and opens what's new |
| 12/26/2026 | The button that collapses the menu is an icon only, named on hover and for screen readers |
| 12/26/2026 | Where data is saved is an info tip beside the sign-in line in the account menu |
| 12/26/2026 | Text under page headings and in cards runs the full width, with no line-length cap |
| 12/26/2026 | Highlighted words in a sentence share its baseline |
| 12/26/2026 | Figure widgets keep their own height beside a taller card |
| 12/26/2026 | A chart's lowest-point label sits under the point, clear of the line |
| 12/26/2026 | Toward debt is blue on bars and its main total |
| 12/26/2026 | Red means over budget or needs action |
| 12/26/2026 | New logo: home plate, roof and "$" in the guide's colors. The name beside it is plain "Homebase", because a second "$" is redundant |
| 12/26/2026 | The name is "Homebase" everywhere, with no "$" in the word. The "$" stays in the logo mark |
| 12/27/2026 | The logo is one color: white, or navy on light pages. The app icon is white on navy in both modes. Only Beta keeps a colored roof |
| 12/27/2026 | Installing Homebase like an app is shown on the website and in the walkthrough. An Install button appears only when the browser offers it; everyone else gets the steps |
| 12/27/2026 | The website lives beside the app at `/Homebase/welcome/`; its links always open the main app |
| 12/27/2026 | Walkthrough callouts are the opposite of the page, navy on light and white on dark, and never take the theme's colors, so they stand out in all nine themes |
| 12/27/2026 | Every product shows it is made by c8creative, with the mark and name at the bottom |
| 12/27/2026 | Footer columns appear only when they have something in them, so nothing leaves a gap at any width |
| 12/27/2026 | Ask "What should we call you?" right after someone chooses to start without an account, and the first time they sign in with Google (filled in from Google). Without an account it can be skipped |
| 12/27/2026 | The Google profile picture shows by default for people signed in with Google, with an On/Off switch in Settings → General |
| 12/27/2026 | With Google sign-in, a person's name is kept in their Drive and leaves the browser when they sign out, so it never shows up for the next person |
| 12/27/2026 | When a file repeats spending that's already here, ask one question for the whole file: "Add only what's new" (the main button) or "Add everything". Lines that are only close stay in the possible duplicates list and are never skipped automatically |
| 12/27/2026 | The import window suggests adding bank exports first. It is a tip, not a warning, because many people only have a spreadsheet |
| 12/27/2026 | Everyone can get back to the start screen: Sign out in the account menu and in Settings, and a link on the "Set up your budget" screen |
| 12/27/2026 | Without an account, **Sign out** keeps the budget in the browser and says so. **Start over** erases it, lists what goes and offers a backup first. The backup never starts the erase by itself, because the app can't tell whether a download was saved |
| 12/27/2026 | A name, AI key and bank link belong to one person's budget. They leave the browser's shared settings at sign-out, so the next person never gets them |
| 12/27/2026 | The c8creative mark appears once, in the footer, and not in the menu (Josh: elements were getting repetitive). Before adding anything that repeats what's already on the screen, leave it out |
| 12/27/2026 | Messages at the bottom use the screen's width, up to 560 px, so they don't become tall and narrow on phones |
| 12/27/2026 | Reports takes the place of Insights & chat in the menu, because Insights already has a button at the top of every page (Josh) |
| 12/27/2026 | The Insights button is labeled "Insights" on tablets and computers, and is the icon alone on phones (Josh) |
| 12/27/2026 | The month control is a slim outline with the short month ("Nov 2026") on every screen, so it doesn't outweigh the buttons beside it (Josh) |
| 12/27/2026 | A report uses the categories people already have and never changes them. Names in a report belong to that report only |
| 12/27/2026 | Nothing in a report is ticked for people, and suggested names can always be changed, because only they know what was for work. Reports say they aren't tax advice |
| 12/27/2026 | A report keeps the dates it was made for. It never rolls over to a new year by itself |
| 12/27/2026 | Support Homebase is in the account menu only: $3, $5 or $10 a month, or any amount once, paid on Stripe's page. It shows in the main app only when the real payment links are in (Josh chose voluntary support with a one-time option) |
| 12/27/2026 | PDF statements are checked against their own starting and ending balances. The preview always says whether they matched, were off, or had nothing to check against. When they're off, "Don't save this file" is the main button |
| 12/28/2026 | A wait on an outside service always has a time limit and ends with what happened and what to do. AI features switch to a lighter Gemini model when the recommended one is overloaded or slow, but never replace a model the person typed in |
| 12/27/2026 | When several tabs of a workbook have transactions, ask once which to add. Tabs that repeat another one start unticked, and tabs with the same headings are read as one list |
| 12/28/2026 | Investing is progress, like debt payments: never spending, never over budget, and it can't turn a month red (Josh) |
| 12/28/2026 | Money that goes in through a paycheck is worked out from what the person enters. It's always called an estimate, and stays out of Money in and Kept because it never reaches the bank |
| 12/28/2026 | Changing a contribution takes a start date, so past paychecks keep their old amount |
| 12/28/2026 | Homebase keeps what went in apart from market change, and never suggests what to invest in, including in the AI |
| 12/28/2026 | Spending that looks like investing is only suggested. Nothing moves until the person reviews the list |
| 12/28/2026 | The import window asks what kind of statement it is, so the file is read the right way (Josh) |
| 12/28/2026 | An investment statement fills in a form the person checks. It's never saved straight from the file, and the form says whether the lines added up |
| 12/28/2026 | Where a statement covers the dates, its totals replace estimates |
| 12/28/2026 | Statements only, not plan agreements (Josh) |
| 12/28/2026 | Big new features go to the main app with a Beta tag, so people can try them with their real budget (Josh). The separate Beta app stays for changes that could affect saved data |
| 12/28/2026 | A Beta tag comes off when the feature has been checked with real files: Reports after someone uses a saved PDF, Investments after a real contribution and statement |
| 12/28/2026 | The investments graph starts on day one. With no history yet, it shows what's planned to go in, never a guess at growth |
| 12/28/2026 | The Investments card joins the standard Overview only once there's an account to show, so nobody gets an empty card |
| 12/30/2026 | Support Homebase is open in the app (account menu) and on homebasemoney.app, with Stripe's real links. Not on c8creates.com (Josh) |
| 1/1/2027 | The Overview's four money figures sit two by two below 820 px, so an arrow never touches an amount. When any amount is longer than seven characters, all four use smaller type |
