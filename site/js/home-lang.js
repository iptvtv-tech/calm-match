/* Home page: English / Gaeilge switch.
   The choice is kept on this device only (local storage "cm-site-lang"), never sent anywhere.
   It also becomes the starting language for a new child, and the links to Sing along and the Alphabet book carry it.
   The Irish below is a draft: it still has to be checked by a fluent speaker (the page says so in Irish). */
(function () {
  "use strict";
  var CM = window.CM || {};
  var KEY = "cm-site-lang";

  var GA = {
    title: "Calm Match: cluichí foghlama ciúine do pháistí néaréagsúla",
    skip: "Léim go dtí an t-ábhar",
    navAbout: "Eolas", navSing: "Amhráin", navAlpha: "Aibítir", navAccount: "Cuntas", navSupport: "Tacaigh", navPlay: "Imir",
    eyebrow: "Saor in aisce · Gan fógraí · Gan rianú",
    h1: "Cluichí foghlama ciúine, bunaithe ar na rudaí is breá le do pháiste",
    lede: "16 chluiche shéimhe le haghaidh meaitseála, sórtála, focal, uimhreacha, litreacha, patrún agus mothúchán. Breathnaíonn siad agus oibríonn siad ar an mbealach céanna gach uair, le pictiúir de thraenacha, d'ainmhithe, de dhíneasáir agus eile, nó le do ghrianghraif féin. I mBéarla nó i nGaeilge. Deartha le páistí néaréagsúla san áireamh.",
    dMatch: "🚂🚂 Meaitseáil", dThen: "ansin", dSort: "🧺 Sórtáil", dDone: "🏁 Críochnaithe",
    dFind: "Aimsigh é seo", dYes: "Sea! An traein.",
    pathsLabel: "Cá háit le tosú",
    p1b: "Imir anois", p1: "Téigh díreach chuig na cluichí. Níl cuntas ag teastáil.",
    p2b: "Socraigh do mo pháiste", p2: "Ceithre rogha thapa: teanga, leasainm, na pictiúir is fearr leo agus an chuma agus an fhuaim atá air.",
    p3b: "Do scoileanna agus do sheomraí ranga", p3: "Táibléad amháin don rang ar fad, agus a socruithe féin ag gach páiste.",
    insideH: "Cad atá ann",
    in1: "<b>16 chluiche</b><p>Meaitseáil, sórtáil, comhaireamh, litreacha, patrúin, mothúcháin agus tuilleadh. Éiríonn gach ceann rud beag níos deacra nó níos éasca leis féin.</p>",
    in2: "<b><a href=\"singalong/\">Amhráin</a></b><p>23 amhrán a bhfuil dúil ag páistí iontu, le fonn séimh agus focail a lasann de réir mar a sheinntear é.</p>",
    in3: "<b><a href=\"alphabet/\">Leabhar aibítre</a></b><p>Pictiúir do gach litir. Tapáil ceann chun an focal a chloisteáil, nó cuir do ghrianghraif féin leis.</p>",
    in4: "<b><a href=\"visual-schedules.html\">Sceidil agus amadóirí</a></b><p>Sceidil phictiúr, clár \"Ar dtús/Ansin\", amadóir pictiúr agus clár comharthaí.</p>",
    in5: "<b>Clár cainte agus scéalta</b><p>Clár \"Ba mhaith liom\" le 36 chroífhocal, <a href=\"talk-cards.html\">cártaí cainte le priontáil</a>, agus scéalta pictiúr faoi rudaí nua nó deacra.</p>",
    in6: "<b>Ciúin ó thús</b><p>Gan amadóirí, scóir ná cailleadh. Bíonn cnaipe Sos ann i gcónaí. Is féidir an fhuaim, an ghluaiseacht, an chodarsnacht agus méid na gcnaipí a athrú.</p>",
    noteLine: "Oibríonn gach cuid i mBéarla agus i nGaeilge.",
    schoolsH: "Do scoileanna agus do sheomraí ranga",
    sch1: "Cuir mód seomra ranga ar siúl i gcuid na ndaoine fásta, faoi Páistí agus gléas. Tapálann gach páiste a phictiúr féin chun tosú, agus filleann an táibléad ar \"Cé atá ag imirt?\" nuair a chríochnaíonn siad. Coinníonn gach páiste a shocruithe agus a dhul chun cinn féin, ar fad ar an táibléad sin.",
    sch2: "Is féidir achoimre le priontáil agus scarbhileog de na seisiúin a roinnt le tuismitheoirí nó le teiripeoir, agus aistríonn comhad cúltaca socruithe páiste idir an baile agus an scoil.",
    sch3: "<a href=\"schools.html\">Tuilleadh do scoileanna, ranganna uathachais agus Gaelscoileanna</a> <span class=\"en-only\">(i mBéarla)</span>",
    openCM: "Oscail Calm Match",
    adaptH: "Conas a athraíonn sé",
    adapt0: "Úsáideann Calm Match rialacha simplí, soiléire seachas bosca dubh. Is féidir leat gach cinneadh a léamh i gcuid na ndaoine fásta.",
    adapt1: "<b>Taobh istigh de chluiche:</b> cuireann trí fhreagra cheart as a chéile rogha eile leis. Nuair a theipeann faoi dhó ar an seal céanna, taispeántar imlíne bhriste ar an bhfreagra ceart agus baintear rogha amháin.",
    adapt2: "<b>Léarscáil scileanna:</b> 42 scil bheag thar 16 chluiche. Osclaítear scileanna nua de réir mar a fhoghlaimítear na cinn roimhe, mar shampla Patrún A B roimh Phatrún A A B.",
    adapt3: "<b>Tús gan earráid (más mian leat):</b> tosaíonn scileanna nua leis an bhfreagra ceart aibhsithe, agus imíonn an chabhair de réir mar a fhaigheann do pháiste i gceart iad.",
    adapt4: "<b>Plean an tseisiúin:</b> tosaíonn gach seisiún leis an gcluiche is láidre, cleachtann sé rud atá réidh le foghlaim, agus críochnaíonn sé le rud aithnidiúil. Má bhí scil deacair an uair dheireanach, téann sé siar go dtí an ceann roimhe.",
    adapt5: "Feiceann tuismitheoirí léarscáil scileanna, achoimre i dteanga shimplí, stair na seisiún, agus an chúis atá le gach rogha a dhéanann an t-inneall.",
    privH: "Príobháideach i gcónaí",
    priv: "Oibríonn gach rud gan chuntas, agus ansin ní fhágann aon rud an gléas. Má dhéanann tú cuntas tuismitheora (más mian leat), stórálaimid do sheoladh ríomhphoist agus abhatár agus socruithe gach páiste. Fanann ainmneacha, grianghraif agus taifeadtaí na bpáistí ar an ngléas. Níl áit ar bith chun diagnóis a chur isteach, agus ní iarraimid ceann choíche. <a href=\"privacy.html\">Léigh an polasaí príobháideachais</a> <span class=\"en-only\">(i mBéarla)</span>.",
    notH: "Cad nach bhfuil ann",
    not: "Is sraith cluichí cleachtaidh é Calm Match. Ní gléas leighis, uirlis diagnóise ná ionad teiripe, teagaisc ná comhairle ghairmiúil é. Is fearr a oibríonn sé le duine fásta in aice láimhe.",
    freeH: "É a choinneáil saor in aisce",
    free: "Níl fógraí ná gnéithe le híoc ar Calm Match. Má chabhraíonn sé le do theaghlach, is féidir leat cur le costais óstála. Níl aon dualgas ort.",
    supportBtn: "Tacaigh leis an suíomh",
    legalLabel: "Dlíthiúil",
    fPriv: "Príobháideachas", fKids: "Príobháideachas do pháistí", fReq: "Iarratais ar shonraí", fCookies: "Fianáin", fTerms: "Téarmaí", fAcc: "Inrochtaineacht", fSupport: "Tacaigh leis an suíomh", fCredits: "Creidiúintí"
  };

  var EN = {}, ENA = {}, enTitle = document.title;

  function saved() { return CM.siteLang ? CM.siteLang() : null; }
  function childLang() {
    try { var db = JSON.parse(localStorage.getItem("calm-match-data") || "null"), p = db && db.profiles && db.profiles[db.active]; return p && p.settings && p.settings.lang === "ga" ? "ga" : null; }
    catch (e) { return null; }
  }
  function browserGa() {
    var l = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]);
    return String(l[0] || "").toLowerCase().indexOf("ga") === 0;
  }
  // A choice made here wins; then a child already set to Irish on this device; then the browser's own first language.
  function startLang() { return saved() || childLang() || (browserGa() ? "ga" : "en"); }

  // Links to Sing along and the Alphabet book carry ?lang=ga so they open in Irish too.
  function setLinkLang(lang) {
    document.querySelectorAll('a[href^="singalong/"], a[href^="alphabet/"]').forEach(function (a) {
      var h = a.getAttribute("href").replace(/\?lang=ga$/, "");
      a.setAttribute("href", lang === "ga" ? h + "?lang=ga" : h);
    });
  }

  function apply(lang) {
    var ga = lang === "ga";
    document.documentElement.lang = ga ? "ga" : "en";
    document.title = ga ? GA.title : enTitle;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t");
      if (!(k in EN)) EN[k] = el.innerHTML;
      el.innerHTML = ga && GA[k] != null ? GA[k] : EN[k];
    });
    document.querySelectorAll("[data-ta]").forEach(function (el) {
      var k = el.getAttribute("data-ta");
      if (!(k in ENA)) ENA[k] = el.getAttribute("aria-label");
      el.setAttribute("aria-label", ga && GA[k] != null ? GA[k] : ENA[k]);
    });
    document.querySelectorAll(".ga-note").forEach(function (el) { el.hidden = !ga; });
    document.querySelectorAll(".lang-switch button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    setLinkLang(lang);
  }

  function init() {
    var sw = document.querySelector(".lang-switch");
    if (!sw) return;
    sw.hidden = false;
    sw.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-lang]");
      if (!b) return;
      var lang = b.getAttribute("data-lang");
      if (CM.safeSet) CM.safeSet(KEY, lang);
      apply(lang);
    });
    var lang = startLang();
    if (lang === "ga") apply("ga");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
