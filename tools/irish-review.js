#!/usr/bin/env node
/* Builds docs/irish-review.md: every piece of Irish on the site beside its English, in one document for a
   fluent Irish speaker to check. Reads the site's own code, so it stays current.

       node tools/irish-review.js

   Sections: child-facing phrases, games, themes, feelings and game words, routines, Alphabet book, Talk board,
   schedule activities, first-time setup, Grown-ups area, Sing along, numbers, and the questions we have.
   Corrections go back into the source files named in each section; after that run
   node tools/audio/harvest.js --lang ga and node tools/irish-review.js again. */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), SITE = path.join(ROOT, "site");
const read = (p) => fs.readFileSync(path.join(SITE, p), "utf8");

// Load the shared word lists the way harvest.js does.
global.window = global;
global.CM = window.CM = { esc: (s) => String(s), safeGet: () => null, safeSet: () => true };
global.document = { getElementById: () => null, addEventListener() {}, querySelectorAll: () => [] };
for (const f of ["js/engine.js", "js/i18n.js", "js/symbols.js", "js/games.js", "js/talk.js", "js/cards.js", "js/stories.js", "js/alphabet.js"]) eval(read(f));

// Pull an object literal out of a file by its opening text ("var T = {"), matching braces.
function literal(src, opener) {
  const i = src.indexOf(opener); if (i < 0) throw new Error("not found: " + opener);
  let j = src.indexOf("{", i), depth = 0, inStr = null;
  for (let k = j; k < src.length; k++) {
    const c = src[k], prev = src[k - 1];
    if (inStr) { if (c === inStr && prev !== "\\") inStr = null; continue; }
    if (c === '"' || c === "'" || c === "`") { inStr = c; continue; }
    if (c === "/" && src[k + 1] === "/") { k = src.indexOf("\n", k); continue; }
    if (c === "/" && src[k + 1] === "*") { k = src.indexOf("*/", k) + 1; continue; }
    if (c === "{") depth++;
    if (c === "}") { depth--; if (!depth) return eval("(" + src.slice(j, k + 1) + ")"); }
  }
  throw new Error("unbalanced: " + opener);
}
function array(src, opener) {
  const i = src.indexOf(opener); if (i < 0) throw new Error("not found: " + opener);
  let j = src.indexOf("[", i), depth = 0, inStr = null, inRe = false;
  for (let k = j; k < src.length; k++) {
    const c = src[k], prev = src[k - 1];
    if (inStr) { if (c === inStr && prev !== "\\") inStr = null; continue; }
    if (c === '"' || c === "'") { inStr = c; continue; }
    if (c === "[") depth++;
    if (c === "]") { depth--; if (!depth) return src.slice(j, k + 1); }
  }
  throw new Error("unbalanced: " + opener);
}

const esc = (s) => String(s == null ? "" : s).replace(/\|/g, "\\|").replace(/\n/g, " ");
let out = [];
const h = (t) => out.push("", "## " + t, "");
const p = (t) => out.push(t, "");
function table(rows, head) {
  head = head || ["English", "Irish", "OK? / correction"];
  out.push("| " + head.join(" | ") + " |", "|" + head.map(() => "---").join("|") + "|");
  for (const r of rows) out.push("| " + r.map(esc).join(" | ") + (r.length < head.length ? " |" : "") + " |");
  out.push("");
}
let total = 0;
const count = (rows) => { total += rows.length; return rows; };

/* ---------- header ---------- */
const today = new Date().toISOString().slice(0, 10);
out.push("# Calm Match — Irish (Gaeilge) review sheet", "", "_Made " + today + " by `node tools/irish-review.js`. Everything Irish on the site, beside its English._", "");
p("**For the checker.** Calm Match is a free site of calm learning games for neurodivergent children (about 3 to 9), used by a child with a parent or teacher. " +
  "The Irish was written by the site's maker, who is not a fluent speaker, and is read aloud to children, so natural, simple, spoken Irish matters more than literal translation. " +
  "Short is good: these show on buttons and cards. Please write a correction in the last column, or just mark ✓. " +
  "Where a word sits in a gap like `{name}` or `{n}`, the site fills it in (a picture name, a number), so please say if the words around the gap need to change with it (for example a number before a noun). " +
  "If something should simply not be said in Irish the way it is in English, say so.");
p("**Dialect.** One consistent dialect across the site, your own. Please tell us which, so it can be credited and so the voice recordings (later) match.");

/* ---------- 1 child-facing phrases ---------- */
h("1. Phrases the games say and show (site/js/i18n.js)");
p("Spoken aloud to the child and shown on the screen. `{name}` = a picture or word, `{game}`/`{next}` = a game name, `{n}`/`{m}`/`{s}` = a number, `{l}` = a letter, `{x}`/`{reward}` = a Talk board word or activity, `{list}` = game names joined by \"then\", `{does}` = a game's one-line description.");
{
  const en = CM.STRINGS.en, ga = CM.STRINGS.ga;
  table(count(Object.keys(en).map((k) => [en[k], ga[k], ""])));
}

/* ---------- 2 games ---------- */
h("2. Games: names and what they do (site/js/engine.js `CM.GAMES`)");
table(count(Object.keys(CM.GAMES).map((g) => [CM.GAMES[g].label + " — " + CM.GAMES[g].does, CM.GAMES[g].ga + " — " + CM.GAMES[g].doesGa, ""])));

/* ---------- 3 themes ---------- */
h("3. Picture names by theme (site/js/engine.js `CM.THEMES`)");
p("Said on their own (\"traein\") and inside sentences (\"Aimsigh an traein\"). If a name needs an article or a mutation inside the sentences in section 1, please say which.");
for (const k of Object.keys(CM.THEMES)) {
  const th = CM.THEMES[k];
  out.push("**" + th.group.en + " / " + th.group.ga + "**", "");
  table(count(th.items.map((it) => [it[0] + " " + it[1], it[2], ""])));
}

/* ---------- 4 feelings and game words ---------- */
h("4. Feelings, \"Why?\" scenes and \"Where?\" words (site/js/engine.js, site/js/games.js)");
table(count(CM.FEELINGS.map((f) => [f.en + " — " + f.q.en, f.ga + " — " + f.q.ga, ""])));
const GW = CM.GAME_WORDS;
out.push("Goes together pairs:", "");
table(count(GW.TOGETHER.map((pr) => [pr[0][1] + " + " + pr[1][1], pr[0][2] + " + " + pr[1][2], ""])));
out.push("How do they feel? scenes:", "");
table(count(GW.WHY.map((w) => [w.e + " " + w.en, w.ga, ""])));
out.push("Where is it? (word, then the sentence said):", "");
table(count(GW.WHERE.map((w) => [w.en + " — " + w.sayEn, w.ga + " — " + w.sayGa, ""])));
{
  // The Sort game's colour and shape baskets (site/js/app.js SORT_COLOURS, SORT_SHAPES).
  const appSrc = read("js/app.js");
  const baskets = [...appSrc.matchAll(/\{\s*key:\s*"[a-z]+",\s*en:\s*"([^"]+)",\s*ga:\s*"([^"]+)",\s*icon:\s*"([^"]+)"/g)].map((m) => [m[3] + " " + m[1], m[2], ""]);
  out.push("Sort game: colour and shape baskets (site/js/app.js):", "");
  table(count(baskets));
}

/* ---------- 5 routines ---------- */
h("5. Steps in order: routines and their steps (site/js/engine.js `CM.SEQUENCES`)");
for (const s of CM.SEQUENCES) {
  out.push("**" + s.en + " / " + s.ga + "**", "");
  table(count(s.steps.map((x) => [x[0] + " " + x[1], x[2], ""])));
}

/* ---------- 6 alphabet ---------- */
h("6. Alphabet book (site/js/alphabet.js, site/alphabet/book.js, site/js/speech.js)");
p("Irish has " + CM.alpha.letters("ga").length + " letters here: " + CM.alpha.letters("ga").join(" ") + ". Each card shows a picture and its word; tapping it says the letter, a pause, then the word (\"B … bó\"). " +
  "Words were chosen for their first **sound**. Please check each word is natural, correctly spelled with its fadas, and starts with that letter's sound.");
for (const L of CM.alpha.letters("ga")) {
  const words = CM.alpha.WORDS.ga[L] || [];
  out.push("**" + L + "** — " + (words.map((w) => w[0] + " " + w[1]).join(" · ") || "(no words yet)"), "");
}
out.push("");
table(count(CM.alpha.letters("ga").map((L) => [L, (CM.alpha.WORDS.ga[L] || []).map((w) => w[1]).join(", "), ""])), ["Letter", "Irish words", "OK? / correction"]);
const UI = literal(read("alphabet/book.js"), "var UI = {");
out.push("Words on the Alphabet book's screens:", "");
table(count(Object.keys(UI.en).map((k) => [UI.en[k], UI.ga[k] == null ? "— (not used in Irish: no X)" : UI.ga[k], ""])));
const help = literal(read("js/speech.js"), "help: {");
out.push("The note shown when a device has no Irish voice:", "");
table(count([[help.en, help.ga, ""]]));

/* ---------- 7 talk board ---------- */
h("7. Talk board words (site/js/symbols.js, made by tools/build-symbols.py)");
p("A child taps these to say \"I want …\" or to build a short sentence. Corrections go in `tools/build-symbols.py` (the Irish column), then run it again.");
table(count(Object.keys(CM.SYMBOLS).map((id) => [CM.SYMBOLS[id][0], CM.SYMBOLS[id][1], ""])));
out.push("Printed talk cards (site/js/cards.js). Starter cards go next to a picture card (\"Ba mhaith liom\" + \"úll\"); \"…\" marks where the word goes when Irish puts it in the middle. Whole-sentence cards say it all on one card. See question 8.", "");
table(count(CM.cards.STARTERS.map((s) => [s[1] + " …", s[2], ""])));
table(count(CM.cards.SENTENCES.map((s) => [s[1], s[2], ""])));
{
  // Irish on the public Talk cards page and the names of the free printable PDFs.
  const tc = read("talk-cards.html"), py = fs.readFileSync(path.join(ROOT, "tools/printables.py"), "utf8");
  const pdf = [...py.matchAll(/\("ga",\s*"gaeilge",\s*"([^"]+)"\)/g)].map((m) => m[1]);
  const spans = [...new Set([...tc.matchAll(/<span lang="ga">([^<]+)<\/span>/g)].map((m) => m[1]))];
  const enFor = { "Ba mhaith liom": "I want", "Ba mhaith liom úll": "I want an apple", "Is maith liom": "I like", "Is maith liom úll": "I like apples", "stiallacha abairte": "sentence strips" };
  out.push("The public Talk cards page (site/talk-cards.html) and the free printable PDFs (tools/printables.py):", "");
  table(count(spans.map((s) => [enFor[s] || "(on the page)", s, ""]).concat(pdf.map((s) => ["PDF title: " + (/Stiallacha/.test(s) ? "Sentence strips (Irish)" : "I want cards (Irish)"), s, ""]))));
}

/* ---------- 8 activities ---------- */
h("8. Schedule activities (site/js/i18n.js `CM.ACTIVITIES`)");
p("Used on visual schedules, the First/Then board and the token board (\"3 more, then {reward}\").");
table(count(CM.ACTIVITIES.map((a) => [a[0] + " " + a[1], a[2], ""])));

/* ---------- 9 setup ---------- */
h("9. First-time setup screens (site/js/setup.js)");
const T = literal(read("js/setup.js"), "var T = {");
table(count(Object.keys(T.en).map((k) => [T.en[k], T.ga[k], ""])));

/* ---------- 10 grown-ups ---------- */
h("10. Grown-ups area (site/js/grown-ga.js)");
p("Shown to parents and teachers when they switch the Grown-ups area to Gaeilge. Written, not spoken. Game and picture names inside it stay as in sections 2 and 3.");
const gaSrc = read("js/grown-ga.js");
const GAdict = literal(gaSrc, "var GA = {");
table(count(Object.keys(GAdict).map((k) => [k, GAdict[k], ""])));
out.push("Patterns with a number in them:", "");
table(count(array(gaSrc, "var PATTERNS = [").split("\n").map((l) => l.trim()).filter((l) => l.startsWith("[/")).map((l) => { const m = l.match(/^\[\/(.*)\/,\s*"(.*)"\]/); return m ? [m[1].replace(/\(\.\+\)/g, "{x}").replace(/child\(\?:ren\)\?/g, "children").replace(/\\\./g, ".").replace(/\\d\+/g, "{n}").replace(/[\^$()]/g, "").replace(/\\\?/g, "?"), m[2].replace(/\$\d/g, m[1].indexOf("(.+)") >= 0 ? "{x}" : "{n}"), ""] : null; }).filter(Boolean)));
out.push("Child mode header on the Sing along and Alphabet pages (site/js/childbar.js):", "");
table(count([["Home", "Abhaile", ""]]));

/* ---------- 11 sing along ---------- */
h("11. Sing along (site/singalong/songs.js, site/singalong/shared.js)");
p("The song lyrics have their own sheet, `docs/singalong-irish-lyrics.md`, with syllable counts so the words stay on the tune: please check them there, singing along at calmmatch.com/singalong/ with GA chosen. The lines we were least sure of: Old MacDonald (\"feirm\" as two syllables, \"gog\", \"le hoinc oinc\"); Baa Baa Black Sheep (\"Tá, tá, tá mo mhála lán!\"); This Old Man (\"le cnig cnag is patapat\", \"rith sé abhaile go beo\"); Row Row Row Your Boat (\"Seol\", \"lúcháireach\"); Yankee Doodle (\"Dúdlí Beag\", \"seinm\" as two syllables); Are You Sleeping (\"Id' chodladh fós?\"); Jack and Jill (\"Seán is Síle\", \"le torann mór\").");
const songsSrc = read("singalong/songs.js");
const titles = [...songsSrc.matchAll(/title:\s*\{\s*en:\s*'([^']*)',\s*ga:\s*'([^']*)'\s*\}/g)].map((m) => [m[1], m[2], ""]);
out.push("Song titles:", "");
table(count(titles));
const alts = [...songsSrc.matchAll(/alt:\s*\{\s*en:\s*'([^']*)',\s*ga:\s*'([^']*)'\s*\}/g)].map((m) => [m[1], m[2], ""]);
out.push("Picture descriptions (read by screen readers):", "");
table(count(alts));
const SS = literal(read("singalong/shared.js"), "en: {");
const SG = literal(read("singalong/shared.js").slice(read("singalong/shared.js").indexOf("ga: {")), "ga: {");
out.push("Words on the Sing along screens:", "");
table(count(Object.keys(SS).map((k) => [SS[k], SG[k], ""])));

/* ---------- 12 numbers ---------- */
h("12. Numbers");
p("Emma will say numbers on their own (counting: \"a haon, a dó, a trí\" — please confirm the forms below) and **inside phrases** where the noun follows the number. For the phrases, please write out how each should be said for 1, 2, 3 … 10 (and the pattern for 11–20 and tens), e.g. \"nóiméad amháin fágtha / dhá nóiméad fágtha / trí nóiméad fágtha\". The recordings will follow what you write.");
const ga = CM.STRINGS.ga;
const numTpl = Object.keys(ga).filter((k) => /\{(n|m|s)\}/.test(ga[k])).map((k) => [CM.STRINGS.en[k], ga[k], ""]);
table(count(numTpl), ["English", "Irish (as written)", "How to say it with 1, 2, 3 … (please write out)"]);
const cnt = ["a náid", "a haon", "a dó", "a trí", "a ceathair", "a cúig", "a sé", "a seacht", "a hocht", "a naoi", "a deich", "a haon déag", "a dó dhéag", "a trí déag", "a ceathair déag", "a cúig déag", "a sé déag", "a seacht déag", "a hocht déag", "a naoi déag", "fiche"];
table(count(cnt.map((w, i) => [String(i), w, ""])), ["Number", "Counting form used", "OK? / correction"]);

/* ---------- 13 questions ---------- */
h("13. Questions for you");
out.push(
  "1. **Alphabet cards.** English cards say \"A, for apple\" in one go. Irish cards currently say the letter, a pause, then the word (\"B … bó\"). Would \"B mar bhó\" be natural for a small child, and if so, which letters mutate the word after \"mar\"? Or is letter-then-word better?",
  "2. **Letter names.** How should each of the 18 letters be named aloud for a child (á, bé, cé … or the English names)?",
  "3. **Praise.** English says \"Yes! That's the train.\" Irish says \"Maith thú! traein.\" Should there be an article (\"an traein\") or a different shape?",
  "4. **Numbers before nouns** — see section 12.",
  "5. **Names.** When the child's name is added to a phrase (\"Inniu, {name}\"), the recording of the name is in the parent's own voice. Is there anything about the words around the name that should change (vocative \"a Sheáin\" can't be done, since the name is a recording)?",
  "6. **The Grown-ups area** — any phrase that is grammatically fine but would read oddly to a parent or teacher.",
  "7. **Your name for the credits page**, and the dialect to name there.",
  "8. **Talk cards (section 7).** A starter card sits next to a picture card, so it works best when the Irish comes before the word, as in \"Ba mhaith liom\" + \"úll\". \"I need\" (\"Teastaíonn … uaim\") and \"I feel\" (\"Tá mé …\") don't do that for every word. Is there a natural way to say \"I need\" and \"I feel\" with the word at the end, or are whole-sentence cards better for these? Also: \"I feel sad\" is \"Tá mé brónach\" so it isn't mixed up with \"Tá brón orm\" (sorry). Is that right?",
  "",
  "Questions about the corrections you sent on 17 November (section 17). We have not changed anything yet, so these are only to be sure each change is meant:",
  "",
  "9. **Your 17 November corrections: which spelling to follow.** Several corrections use spoken or local forms rather than the Official Standard (An Caighdeán) the site uses now: \"inniú\" (standard \"inniu\"), \"lé\" (standard \"le\"), \"a thógaint\" (standard \"a thógáil\"), \"ar an dtalamh\" (standard \"ar an talamh\"). Should the whole site follow your way of speaking, or the standard?",
  "10. **\"lead\"** in \"Is féidir lead Sos…\": is that a typo for \"leat\"?",
  "11. **\"Sos a thógaint\"** means \"take a break\". The line tells the child to tap the button labelled \"Sos\" (Break). Did you mean \"take a break\", or should it stay \"press Sos\" (Sos a bhrú)?",
  "12. **\"an uachtar reoite\"**: the standard has \"an t-uachtar\". Was dropping the t- meant?",
  "13. **\"cairt\" for car**: is that the word young children would know? \"cairt\" can also mean \"cart\". If it changes, the Alphabet book's C list and the schedule activity \"Carr\" (section 8) change with it.",
  "14. **\"casóidh\" for coat**: did you mean \"casóg\" (jacket), or something else?",
  "15. **\"réalt\" for star**: both forms exist. Switching also changes the Alphabet book and, later, the Irish recordings. Which do you prefer?",
  "16. **\"Inniú, {name}\" and \"Cluichí inniú: {n}\"**: we think only the word \"inniu\" changes and the \", {name}\" and \": {n}\" stay. Is that right?",
  ""
);

/* ---------- 14 home page ---------- */
h("14. Home page (site/js/home-lang.js, site/index.html)");
p("New in December: the home page has an English / Gaeilge switch. Read by parents and teachers, not spoken. Tags like <b> and links are left out here.");
{
  const html = read("index.html"), homeSrc = read("js/home-lang.js"), HG = literal(homeSrc, "var GA = {");
  const strip = (s) => String(s).replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/\s+/g, " ").replace(/ ([,.;:!?)])/g, "$1").trim();
  // The English inner text of the first element carrying data-t="key" (matching nested tags of the same name).
  function enOf(k) {
    const m = html.match(new RegExp("<([a-z0-9]+)\\b[^>]*\\bdata-t=\"" + k + "\"[^>]*>"));
    if (!m) { const a = html.match(new RegExp("data-ta=\"" + k + "\"")); if (!a) return null; const lab = html.slice(0, a.index).match(/aria-label="([^"]*)"[^<]*$/) || html.slice(a.index).match(/^[^>]*aria-label="([^"]*)"/); return lab ? lab[1] : null; }
    const tag = m[1], start = m.index + m[0].length, re = new RegExp("<(/?)" + tag + "\\b[^>]*>", "g"); re.lastIndex = start;
    let depth = 1, x;
    while ((x = re.exec(html))) { depth += x[1] ? -1 : 1; if (!depth) return html.slice(start, x.index); }
    return null;
  }
  const titleEn = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const rows = Object.keys(HG).map((k) => [strip(k === "title" ? titleEn : enOf(k) || "(" + k + ")"), strip(HG[k]), ""]);
  const note = (html.match(/<p class="ga-note"[^>]*>([\s\S]*?)<\/p>/) || [])[1];
  if (note) rows.push(["(Shown only in Irish) The Irish on this site is still being checked by a fluent speaker, so some words may change.", strip(note), ""]);
  table(count(rows));
}

/* ---------- 15 stories ---------- */
h("15. My stories: starter stories and how-tos (site/js/stories.js)");
p("Short picture stories a grown-up can add for a child (going to the dentist, a fire drill) and step-by-step how-tos (washing hands). Read aloud to the child, one page at a time, in the games' language. Grown-ups can change any words.");
{
  const SG = literal(read("js/stories.js"), "var GA = {");
  for (const tp of CM.stories.TEMPLATES) {
    const g = SG[tp.key]; if (!g) continue;
    out.push("**" + tp.title + " / " + g[0] + "**", "");
    table(count([[tp.title + " (title)", g[0], ""]].concat(tp.pages.map((pg, i) => [pg[1], g[1][i] || "(no Irish yet)", ""]))));
  }
}

/* ---------- 16 least sure ---------- */
h("16. Lines we're least sure of");
p("Written by a non-fluent reviewer, so these may be fine. Each says in brackets why it was flagged. The same lines also appear in their own sections above.");
{
  const S = CM.STRINGS, G = (k) => S.ga[k], E = (k) => S.en[k];
  const byEn = (en) => Object.keys(S.en).find((k) => S.en[k] === en);
  const flag = (en, why) => { const k = byEn(en); return k && G(k) != null ? [E(k) + " (" + why + ")", G(k), ""] : null; };
  const rows = [
    flag("{n} games, then all done", "the Irish says \"Games today: {n}\", not \"then all done\". Is that OK?"),
    flag("First {list}. Then we're all done.", "the Irish starts \"Today:\" rather than \"First\". Is that OK?"),
    flag("Something new is open: {skill}", "the Irish leaves out the skill's name"),
    flag("Stop for now", "\"Stop\" may be English; is \"Stad anois\" better?"),
    flag("That was the last game.", "\"B'shin\" or the standard \"B'in\"?"),
    flag("Time for: {reward}", "is \"Am do\" natural, or \"Am le haghaidh\"?"),
    flag("Yes! That's the {name}.", "see question 3"),
  ].filter(Boolean);
  const HG = literal(read("js/home-lang.js"), "var GA = {");
  rows.push(["Home page: One tablet for the whole class, and each child keeps their own settings. (\"a socruithe\" after \"gach páiste\": should it be \"a shocruithe\"?)", HG.p3, ""]);
  rows.push(["Home page: Set up for my child (is \"Socraigh do mo pháiste\" natural for a button?)", HG.p2b, ""]);
  rows.push(["Home page: 16 gentle games (number before a noun: \"16 chluiche shéimhe\"; see section 12)", HG.lede.split(".")[0] + ".", ""]);
  rows.push(["Home page: ...in the grown-ups' area, under Children and device. (\"faoi Páistí agus gléas\": should the menu name be lenited, \"faoi Pháistí\"?)", HG.sch1.split(".")[0] + ".", ""]);
  const SG = literal(read("js/stories.js"), "var GA = {");
  rows.push(["Washing hands: All clean! (is \"Glan ar fad!\" natural for a child?)", SG.wash[1][5], ""]);
  const GAgrown = literal(read("js/grown-ga.js"), "var GA = {");
  const stK = "Starter stories are in English. Change any words, including into Irish, and swap in names and your own photos.";
  if (GAgrown[stK]) rows.push(["Grown-ups: " + stK + " (out of date: the starter stories now have Irish too, so the English and Irish will both change)", GAgrown[stK], ""]);
  table(count(rows));
}

/* ---------- 17 earlier corrections ---------- */
h("17. Your corrections from 17 November (not applied yet)");
p("You sent these on 17 November. The review page's storage was lost on 22 November, so they are copied here by hand so nothing is forgotten. None is on the site yet: we're waiting on the questions in section 13 (9 to 16). Please tick each one you still want, or write a change. Our copy stopped after the Alphabet book, so if you also sent corrections to song lyrics, please add them again in the Sing along sheet.");
{
  // From the checker's "Copy all corrections" of 17 Nov 2026 (kept in the project notes). Each row checks the Irish
  // is still what he saw, so a later edit can't leave a stale line here.
  const C = [
    ["Today, {name}", "Inniu, {name}", "Inniú, {name}"],
    ["{n} games, then all done", "Cluichí inniu: {n}", "Cluichí inniú: {n}"],
    ["You can tap Break any time.", "Is féidir leat Sos a bhrú am ar bith.", "Is féidir lead Sos a thógaint am ar bith."],
    ["First {list}. Then we're all done.", "Inniu: {list}. Ansin, críochnaithe.", "Inniú: {list}. Ansin, críochnaithe"],
    ["🚗 car (picture name)", "carr", "cairt"],
    ["⭐ star (picture name, in two themes)", "réalta", "réalt"],
    ["🧥 coat (picture name)", "cóta", "casóidh"],
    ["🍦⬇️ The ice cream fell on the ground.", "Thit an t-uachtar reoite ar an talamh.", "Thit an uachtar reoite ar an dtalamh."],
    ["Alphabet book, C", "cat, carr, cáis, capall, cupán", "cat, cairt, cáis, capall, cupán"],
    ["Alphabet book: ends with {l}", "(no Irish yet)", "a chríochnaíonn lé {l}"],
    ["Alphabet book: {w}. {w} ends with {l}.", "{w}.", "{w}. {w} a chríochnaíonn lé {l}."],
  ];
  const sheet = out.join("\n");
  table(count(C.map((r) => {
    const still = r[1] === "(no Irish yet)" || sheet.indexOf("| " + r[1].replace(/\|/g, "\\|") + " |") >= 0;
    return [r[0] + " — on the site now: " + r[1] + (still ? "" : " (this line has changed since)"), r[2], ""];
  })), ["English", "Your correction", "Still want it? / change"]);
}

p("_" + total + " items in this sheet._");
fs.mkdirSync(path.join(ROOT, "docs"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "docs/irish-review.md"), out.join("\n"));
console.log("docs/irish-review.md: %d items", total);
