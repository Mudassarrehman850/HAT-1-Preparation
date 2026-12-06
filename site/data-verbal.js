window.HAT = window.HAT || { sections: [], vocab: [] };

window.HAT.sections.push({
  id: "verbal",
  title: "4 · Verbal (30%)",
  area: "Verbal",
  blurb: "Analogies, grammar, sentence correction, synonyms and antonyms, and reading passages.",
  lessons: [
    {
      id: "v-analogy", title: "Analogies",
      intro: "BEE : HONEY :: COW : MILK. Read it as “a bee is to honey as a cow is to milk”.",
      html: `
<div class="box steps"><b class="t">Steps</b><ol>
<li>Make a short sentence that links the first pair: “A bee <b>makes</b> honey.”</li>
<li>Put each option into the <b>same sentence</b>: “A cow makes milk” ✓, “A spider makes a web” — a web is not a food product like honey, so it is a weaker fit.</li>
<li>If two options fit, make your sentence more exact (“makes a food we eat”).</li></ol></div>
<h2>Common relationship types</h2>
<table><tr><th>Type</th><th>Example</th></tr>
<tr><td>Worker → place</td><td>doctor : hospital</td></tr>
<tr><td>Tool → use</td><td>knife : cut, pen : write</td></tr>
<tr><td>Young → adult</td><td>puppy : dog, kitten : cat</td></tr>
<tr><td>Opposites</td><td>hot : cold, ancient : modern</td></tr>
<tr><td>Part → whole</td><td>page : book, brick : wall</td></tr>
<tr><td>Instrument → what it measures</td><td>thermometer : temperature, scale : weight</td></tr>
<tr><td>Maker → creation</td><td>author : novel, composer : symphony</td></tr>
<tr><td>Animal → sound</td><td>crow : caw, lion : roar</td></tr></table>
<div class="box trap"><b class="t">Trap</b>Picking an option just because its words are related to the topic (painter : brush for author : novel). The <b>relationship</b> must match, not the topic.</div>`,
      quiz: [
        { q: "DOCTOR : HOSPITAL :: TEACHER : ?", o: ["student", "school", "book", "lesson"], a: 1, e: "Worker → place of work." },
        { q: "PEN : WRITE :: KNIFE : ?", o: ["sharp", "kitchen", "cut", "steel"], a: 2, e: "Tool → what it is used for." },
        { q: "PUPPY : DOG :: KITTEN : ?", o: ["cat", "mouse", "pet", "milk"], a: 0, e: "Young animal → adult." },
        { q: "HOT : COLD :: ANCIENT : ?", o: ["old", "historic", "modern", "past"], a: 2, e: "Opposites." },
        { q: "PAGE : BOOK :: BRICK : ?", o: ["clay", "wall", "red", "builder"], a: 1, e: "Part → whole." },
        { q: "THERMOMETER : TEMPERATURE ::", o: ["clock : wall", "scale : weight", "ruler : wood", "speed : car"], a: 1, e: "Instrument → what it measures." },
        { q: "AUTHOR : NOVEL ::", o: ["composer : symphony", "reader : book", "actor : stage", "painter : brush"], a: 0, e: "Maker → what they create. A brush is a tool, not a creation." }
      ]
    },
    {
      id: "v-grammar", title: "Sentence completion and grammar",
      intro: "Fill in the blank. Most blanks test one of about eight grammar rules. Learn the rules and these become quick marks.",
      html: `
<h2>The rules that come up most</h2>
<div class="box steps"><b class="t">1. for / since</b><b>for</b> + a length of time (for two hours, for 3 years). <b>since</b> + a starting point (since 2019, since Monday).</div>
<div class="box steps"><b class="t">2. Subject–verb agreement</b><ul>
<li>each, every, everyone, one of the … → singular verb: “One of my friends <b>is</b> a doctor.”</li>
<li>neither … nor / either … or → the verb agrees with the <b>nearer</b> subject: “Neither the teacher nor the students <b>were</b> there.”</li>
<li>news, mathematics, physics → singular: “The news <b>is</b> good.”</li></ul></div>
<div class="box steps"><b class="t">3. Tenses</b><ul>
<li>“yesterday”, “last year”, “in 2020” → simple past (I <b>saw</b> him yesterday), never “have seen”.</li>
<li>“By the time X happened, Y <b>had</b> happened” → past perfect for the earlier action.</li></ul></div>
<div class="box steps"><b class="t">4. Conditionals</b>Imaginary present: “If I <b>were</b> you, I <b>would</b> …” (were for every person).</div>
<div class="box steps"><b class="t">5. -ing after prepositions and “despite”</b>“when <b>leaving</b>”, “despite <b>working</b>”, “interested in <b>learning</b>”, “insisted on <b>paying</b>”.</div>
<div class="box steps"><b class="t">6. Fixed prepositions</b>good <b>at</b>, interested <b>in</b>, depend <b>on</b>, afraid <b>of</b>, insist <b>on</b>, married <b>to</b>, different <b>from</b>, capable <b>of</b>, responsible <b>for</b>.</div>
<div class="box steps"><b class="t">7. a / an</b>Goes by the <b>sound</b>: <b>an</b> honest man (h is silent), <b>an</b> hour, <b>a</b> university (sounds like “you”), <b>a</b> one-way road.</div>
<div class="box steps"><b class="t">8. Comparisons</b>taller <b>than</b> (never “more taller”), the tallest <b>of</b> all, as tall <b>as</b>.</div>
<div class="box trap"><b class="t">Trap</b>Choosing the word that “sounds fancy”. Read the full sentence with each option out loud in your head; the grammatical one usually sounds natural.</div>`,
      quiz: [
        { q: "She has lived in Lahore ___ 2019.", o: ["for", "since", "from", "at"], a: 1, e: "2019 is a starting point → since." },
        { q: "He is very good ___ mathematics.", o: ["in", "on", "at", "with"], a: 2, e: "Fixed phrase: good at." },
        { q: "Neither the teacher nor the students ___ present.", o: ["was", "were", "is", "has been"], a: 1, e: "The verb agrees with the nearer subject, “students” → were." },
        { q: "If I ___ you, I would apologise.", o: ["am", "was", "were", "be"], a: 2, e: "Imaginary condition → were." },
        { q: "He insisted ___ paying the bill.", o: ["in", "on", "for", "to"], a: 1, e: "Fixed phrase: insist on." },
        { q: "___ honest man is respected by all.", o: ["A", "An", "The", "No article"], a: 1, e: "“Honest” starts with a vowel sound (silent h) → an." },
        { q: "By the time we reached the station, the train ___.", o: ["left", "has left", "had left", "leaves"], a: 2, e: "The earlier of two past actions → past perfect." },
        { q: "Despite ___ hard, he failed the test.", o: ["work", "worked", "working", "to work"], a: 2, e: "After “despite” use the -ing form." }
      ]
    },
    {
      id: "v-correction", title: "Sentence correction",
      intro: "Pick the version of the sentence with no error. Check the same few things every time.",
      html: `
<div class="box steps"><b class="t">The checklist (in this order)</b><ol>
<li><b>Subject and verb:</b> singular with singular, plural with plural.</li>
<li><b>Tense:</b> does a time word (yesterday, since, by then) force a tense?</li>
<li><b>Helper verbs:</b> doesn’t + base verb (“doesn’t like”, never “doesn’t likes”).</li>
<li><b>Comparisons:</b> no double comparisons (“more taller”).</li>
<li><b>Pronouns:</b> “between you and <b>me</b>”, “he and <b>I</b> went”.</li>
<li>If all look fine, “no error / original is best” is often correct. Don’t force a change.</li></ol></div>
<div class="box trap"><b class="t">Trap</b>Long sentences with the subject far from the verb: “The list of items <b>is</b> on the desk” (the subject is “list”, not “items”).</div>`,
      quiz: [
        { q: "Choose the correct sentence.", o: ["One of my friends are doctors.", "One of my friend is a doctor.", "One of my friends is a doctor.", "One of my friends were a doctor."], a: 2, e: "“one of my friends” takes a singular verb, and “friends” stays plural." },
        { q: "Choose the correct sentence.", o: ["Each of the students have a book.", "Each of the students has a book.", "Each of the student has a book.", "Each of the students having a book."], a: 1, e: "each → singular verb; “students” stays plural after “of the”." },
        { q: "Choose the correct sentence.", o: ["He don’t like tea.", "He doesn’t likes tea.", "He doesn’t like tea.", "He not like tea."], a: 2, e: "doesn’t + base verb." },
        { q: "Choose the correct sentence.", o: ["I have seen him yesterday.", "I saw him yesterday.", "I had see him yesterday.", "I seen him yesterday."], a: 1, e: "“yesterday” → simple past." },
        { q: "Choose the correct sentence.", o: ["She is more taller than her sister.", "She is taller than her sister.", "She is tallest than her sister.", "She is most tall than her sister."], a: 1, e: "One comparison word only: taller than." },
        { q: "Choose the correct sentence.", o: ["The list of items are on the desk.", "The list of items is on the desk.", "The list of item are on the desk.", "The lists of items is on the desk."], a: 1, e: "The subject is “list” (singular) → is." }
      ]
    },
    {
      id: "v-words", title: "Synonyms and antonyms",
      intro: "Synonym = same meaning. Antonym = opposite meaning. Always check which one the question asks for.",
      html: `
<div class="box steps"><b class="t">Steps</b><ol>
<li>Read the instruction: same or opposite? (Many people lose marks here.)</li>
<li>Know the word? Think of the meaning <b>before</b> looking at the options.</li>
<li>Don’t know it? Use its parts (below) and any sentence it appears in.</li>
<li>Remove options that are clearly positive when the word is clearly negative, or the other way round.</li></ol></div>
<h2>Word parts that unlock hundreds of words</h2>
<table><tr><th>Part</th><th>Meaning</th><th>Examples</th></tr>
<tr><td>bene-</td><td>good</td><td>benefit, benevolent</td></tr>
<tr><td>mal-</td><td>bad</td><td>malnutrition, malicious</td></tr>
<tr><td>ver-</td><td>true</td><td>verify, veracious</td></tr>
<tr><td>chron-</td><td>time</td><td>chronic, chronological</td></tr>
<tr><td>un-, in-, im-, dis-</td><td>not</td><td>unable, invisible, impossible, dishonest</td></tr>
<tr><td>pre-</td><td>before</td><td>predict, prevent</td></tr>
<tr><td>sub-</td><td>under</td><td>submarine, subordinate</td></tr>
<tr><td>omni-</td><td>all</td><td>omnipresent, omnivore</td></tr>
<tr><td>-phobia</td><td>fear</td><td>hydrophobia</td></tr>
<tr><td>loqu-</td><td>speak</td><td>eloquent, loquacious</td></tr></table>
<p>Then learn the cards in the <a href="#/cards">vocabulary deck</a> every day.</p>
<div class="box trap"><b class="t">Trap</b>In an antonym question, one option is usually a synonym, placed there to catch people who forgot the instruction.</div>`,
      quiz: [
        { q: "Synonym of METICULOUS:", o: ["careless", "careful", "quick", "angry"], a: 1, e: "Meticulous = very careful about details." },
        { q: "Antonym of BENEVOLENT:", o: ["kind", "generous", "cruel", "wealthy"], a: 2, e: "Benevolent = kind (bene = good). The opposite is cruel." },
        { q: "Synonym of EPHEMERAL:", o: ["short-lived", "permanent", "beautiful", "ancient"], a: 0, e: "Ephemeral = lasting a very short time." },
        { q: "Antonym of ABUNDANT:", o: ["plentiful", "scarce", "rich", "large"], a: 1, e: "Abundant = plenty; opposite = scarce." },
        { q: "Synonym of CANDID:", o: ["frank", "secretive", "sweet", "careful"], a: 0, e: "Candid = open and honest, frank." },
        { q: "Antonym of OBSOLETE:", o: ["outdated", "old", "modern", "broken"], a: 2, e: "Obsolete = out of date; opposite = modern." },
        { q: "Synonym of LUCID:", o: ["clear", "lucky", "dark", "lazy"], a: 0, e: "Lucid = clear, easy to understand." },
        { q: "In “malnutrition”, the part “mal-” means:", o: ["good", "bad", "much", "without"], a: 1, e: "mal- = bad (malicious, malfunction)." }
      ]
    },
    {
      id: "v-reading", title: "Reading comprehension",
      intro: "A passage, then a few questions. The answers are always in the text. You never need outside knowledge.",
      html: `
<div class="box steps"><b class="t">Steps</b><ol>
<li><b>Read the questions first</b> (just the questions, not the options), so you know what to look for.</li>
<li>Read the passage once at normal speed. Note what each paragraph is about in 3–4 words.</li>
<li>For each question, go back to the exact line. Don’t answer from memory.</li>
<li>“Main idea” questions: the answer covers the whole passage, not one detail.</li>
<li>“Word in context”: put each option in place of the word and reread the sentence.</li>
<li>“Inferred” or “suggests”: the answer is not written directly but must be supported by the text.</li></ol></div>
<h2>Practice passage</h2>
<div class="box idea">For centuries, beekeepers noticed that when a honeybee found a rich patch of flowers, many other bees from the same hive soon arrived there. How the news travelled was a mystery until the Austrian scientist Karl von Frisch studied it closely in the twentieth century. He found that a returning bee performs a “waggle dance” on the honeycomb. The bee runs in a straight line while shaking its body, then circles back and repeats the run. The direction of the straight run, compared with straight up, shows the direction of the food compared with the sun. The length of the waggle tells the distance: the longer the waggle, the farther away the flowers are.<br><br>Not every scientist accepted these findings at first. Some argued that bees simply followed smells. Later experiments, in which researchers moved scents away from the food, showed that bees still flew in the direction the dance described. Von Frisch shared the Nobel Prize in 1973 for this work. Today the dance is seen as one of the most remarkable examples of communication among animals.</div>
<div class="box trap"><b class="t">Trap</b>Choosing an option that is true in real life but not stated or supported in the passage.</div>`,
      quiz: [
        { q: "The passage is mainly about:", o: ["The life of Karl von Frisch", "How honeybees tell each other where food is", "Why bees prefer some flowers", "How the Nobel Prize is awarded"], a: 1, e: "Every paragraph is about the waggle dance as a way to share food locations." },
        { q: "According to the passage, the length of the waggle shows:", o: ["the direction of the food", "the amount of food", "the distance to the food", "the type of flower"], a: 2, e: "“The length of the waggle tells the distance.”" },
        { q: "In the last line, “remarkable” most nearly means:", o: ["ordinary", "extraordinary", "noticeable only to experts", "recent"], a: 1, e: "Put “extraordinary” in its place: the sentence keeps its meaning." },
        { q: "Why did researchers move scents away from the food?", o: ["To attract more bees", "To test whether bees followed the dance or the smell", "To protect the flowers", "To slow the bees down"], a: 1, e: "Some argued bees followed smells; the experiment tested that." },
        { q: "Which can be inferred from the passage?", o: ["Bees cannot smell flowers", "At first, some scientists doubted that the dance carried information", "Von Frisch worked alone all his life", "Bees dance only at night"], a: 1, e: "“Not every scientist accepted these findings at first.” The others are not supported." }
      ]
    }
  ]
});

window.HAT.vocab = [
  { w: "Stringent", m: "strict, demanding", x: "stringent safety rules" },
  { w: "Veracious", m: "truthful", x: "a veracious witness" },
  { w: "Exotic", m: "foreign, unusual", x: "exotic fruits" },
  { w: "Brood", m: "think deeply and worriedly", x: "he brooded over his mistake" },
  { w: "Ubiquitous", m: "found everywhere", x: "mobile phones are ubiquitous" },
  { w: "Candid", m: "open and honest", x: "a candid answer" },
  { w: "Benevolent", m: "kind, generous", x: "a benevolent donor" },
  { w: "Malevolent", m: "wishing harm to others", x: "a malevolent plan" },
  { w: "Meticulous", m: "very careful with details", x: "meticulous notes" },
  { w: "Ephemeral", m: "lasting a very short time", x: "ephemeral fame" },
  { w: "Pragmatic", m: "practical, realistic", x: "a pragmatic solution" },
  { w: "Lucid", m: "clear, easy to understand", x: "a lucid explanation" },
  { w: "Obsolete", m: "out of date, no longer used", x: "obsolete technology" },
  { w: "Abundant", m: "plentiful", x: "abundant rainfall" },
  { w: "Scarce", m: "not enough, rare", x: "water is scarce in deserts" },
  { w: "Diligent", m: "hard-working, careful", x: "a diligent student" },
  { w: "Indolent", m: "lazy", x: "an indolent afternoon" },
  { w: "Eloquent", m: "fluent and persuasive in speaking", x: "an eloquent speech" },
  { w: "Taciturn", m: "saying very little", x: "a taciturn man" },
  { w: "Loquacious", m: "talking a lot", x: "a loquacious guest" },
  { w: "Ambiguous", m: "having more than one meaning, unclear", x: "an ambiguous reply" },
  { w: "Explicit", m: "stated clearly and fully", x: "explicit instructions" },
  { w: "Implicit", m: "suggested but not stated", x: "an implicit threat" },
  { w: "Frugal", m: "careful with money, thrifty", x: "a frugal lifestyle" },
  { w: "Lavish", m: "rich, expensive, generous", x: "a lavish wedding" },
  { w: "Hostile", m: "unfriendly, aggressive", x: "a hostile crowd" },
  { w: "Amiable", m: "friendly, pleasant", x: "an amiable neighbour" },
  { w: "Obstinate", m: "stubborn", x: "an obstinate child" },
  { w: "Docile", m: "easily controlled, obedient", x: "a docile horse" },
  { w: "Prudent", m: "wise, careful about the future", x: "a prudent decision" },
  { w: "Reckless", m: "careless of danger", x: "reckless driving" },
  { w: "Trivial", m: "unimportant", x: "a trivial mistake" },
  { w: "Vital", m: "essential, very important", x: "vital information" },
  { w: "Hinder", m: "make difficult, get in the way of", x: "rain hindered the work" },
  { w: "Facilitate", m: "make easier", x: "technology facilitates learning" },
  { w: "Augment", m: "increase, add to", x: "augment your income" },
  { w: "Diminish", m: "make or become smaller", x: "his fame diminished" },
  { w: "Concise", m: "short and clear", x: "a concise summary" },
  { w: "Verbose", m: "using too many words", x: "a verbose report" },
  { w: "Novice", m: "beginner", x: "a novice driver" },
  { w: "Veteran", m: "very experienced person", x: "a veteran teacher" },
  { w: "Lethargic", m: "tired, without energy", x: "the heat made us lethargic" },
  { w: "Vigorous", m: "strong, energetic", x: "vigorous exercise" },
  { w: "Transparent", m: "see-through; open, honest", x: "a transparent process" },
  { w: "Opaque", m: "not see-through; hard to understand", x: "opaque glass" },
  { w: "Arduous", m: "very difficult, tiring", x: "an arduous climb" },
  { w: "Feasible", m: "possible, can be done", x: "a feasible plan" },
  { w: "Inevitable", m: "certain to happen", x: "change is inevitable" },
  { w: "Integrity", m: "honesty, strong moral principles", x: "a man of integrity" },
  { w: "Hypocrisy", m: "pretending to have beliefs you don’t", x: "political hypocrisy" },
  { w: "Mitigate", m: "make less severe", x: "mitigate the damage" },
  { w: "Aggravate", m: "make worse", x: "aggravate the injury" },
  { w: "Lenient", m: "not strict, tolerant", x: "a lenient judge" },
  { w: "Rigid", m: "stiff, not flexible", x: "rigid rules" },
  { w: "Affluent", m: "wealthy", x: "an affluent area" },
  { w: "Destitute", m: "extremely poor", x: "destitute families" },
  { w: "Gregarious", m: "sociable, liking company", x: "a gregarious person" },
  { w: "Reticent", m: "reserved, not revealing feelings", x: "reticent about his past" },
  { w: "Zeal", m: "great energy and enthusiasm", x: "religious zeal" },
  { w: "Apathy", m: "lack of interest", x: "voter apathy" }
];
