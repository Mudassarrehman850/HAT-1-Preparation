(function () {
  var quant = window.HAT.sections.filter(function (s) { return s.id === "quant"; })[0];
  quant.lessons.push(
    {
      id: "q-work", title: "Work, time and pipes",
      intro: "If you can paint a wall in 4 days, you paint 1/4 of it each day. Thinking in “work per day” solves everything.",
      html: `
<div class="box idea"><b class="t">The idea</b>Turn “days to finish” into “part done per day”. Parts per day can be added when people work together.</div>
<div class="box steps"><b class="t">Steps: two people together</b><ol>
<li>A takes 12 days → A does 1/12 per day. B takes 6 days → 1/6 per day.</li>
<li>Together per day: 1/12 + 1/6 = 1/12 + 2/12 = 3/12 = 1/4.</li>
<li>So together they need <b>4 days</b>.</li></ol>
Shortcut for two people: <span class="f">together = ab ÷ (a + b)</span> → 12 × 6 ÷ 18 = 4.</div>
<h2>The “total units” method (no fractions)</h2>
<div class="box steps"><b class="t">Steps</b><ol>
<li>Pick a total work equal to the LCM of the days. A = 10 days, B = 15 days → LCM 30 units.</li>
<li>A does 30 ÷ 10 = 3 units a day. B does 30 ÷ 15 = 2 units a day.</li>
<li>Together 5 units a day → 30 ÷ 5 = <b>6 days</b>.</li></ol></div>
<h2>Pipes and leaks</h2>
<p>A filling pipe adds, an emptying pipe (or leak) subtracts. Fills in 4 h, empties in 6 h → 1/4 − 1/6 = 3/12 − 2/12 = 1/12 → full in <b>12 hours</b>.</p>
<h2>More workers, fewer days</h2>
<p>men × days stays the same. 6 men × 10 days = 60 man-days → 15 men need 60 ÷ 15 = 4 days.</p>
<div class="box trap"><b class="t">Trap</b>Adding the days (12 + 6 = 18) instead of the rates. Working together is always faster than the faster person alone.</div>`,
      quiz: [
        { q: "A can do a job in 10 days and B in 15 days. Together they take:", o: ["5 days", "6 days", "12.5 days", "25 days"], a: 1, e: "10 × 15 ÷ 25 = 6." },
        { q: "A and B together take 8 days. A alone takes 12. How long for B alone?", o: ["16", "20", "24", "4"], a: 2, e: "1/8 − 1/12 = 3/24 − 2/24 = 1/24 → 24 days." },
        { q: "A pipe fills a tank in 4 h; another empties it in 6 h. Both open, the tank fills in:", o: ["10 h", "12 h", "2.4 h", "5 h"], a: 1, e: "1/4 − 1/6 = 1/12 → 12 h." },
        { q: "6 men finish a job in 10 days. How many days for 15 men?", o: ["3", "4", "5", "25"], a: 1, e: "60 man-days ÷ 15 = 4." },
        { q: "A alone takes 20 days. A works 5 days, then B finishes the rest in 9 days. B alone would take:", o: ["10 days", "12 days", "15 days", "18 days"], a: 1, e: "A did 5/20 = 1/4. B did the other 3/4 in 9 days → whole job in 12 days." }
      ]
    },
    {
      id: "q-profit", title: "Profit, loss, discount and interest",
      intro: "Cost price (CP) is what the shop paid. Selling price (SP) is what you pay. The difference is profit or loss.",
      html: `
<div class="formula">profit = SP − CP          loss = CP − SP<br>profit % = profit ÷ CP × 100   (always on CP)<br>SP = CP × (1 + profit%)      SP = CP × (1 − loss%)</div>
<div class="box ex"><b class="t">Worked example</b>A watch is sold at a 20% loss for Rs 960. What did it cost?
<details><summary>Show solution</summary>20% loss → SP = CP × 0.8. So CP = 960 ÷ 0.8 = 9600 ÷ 8 = <b>Rs 1,200</b>.</details></div>
<h2>Discount</h2>
<p>Discount is taken off the <b>marked (printed) price</b>, not the cost. Marked Rs 1,500 with 20% off → pay 1,500 × 0.8 = Rs 1,200.</p>
<h2>Simple and compound interest</h2>
<div class="formula">simple interest = P × R × T ÷ 100<br>compound amount = P × (1 + R/100)^T</div>
<ul><li>P = money you start with, R = rate per year, T = years.</li>
<li>Simple: 8,000 at 5% for 3 years → 8,000 × 5 × 3 ÷ 100 = <b>1,200</b>.</li>
<li>Compound: 10,000 at 10% for 2 years → 10,000 × 1.1 × 1.1 = 12,100 → interest <b>2,100</b>.</li>
<li>Money doubles under simple interest when R × T = 100 (10% → 10 years).</li></ul>
<div class="box trap"><b class="t">Trap</b>Calculating profit % on the selling price. It is always on the cost price.</div>`,
      quiz: [
        { q: "Bought for Rs 400, sold for Rs 500. Profit %?", o: ["20%", "25%", "30%", "100%"], a: 1, e: "100 ÷ 400 = 25% (on cost)." },
        { q: "Sold at a 20% loss for Rs 960. Cost price?", o: ["Rs 1,152", "Rs 1,100", "Rs 1,200", "Rs 1,250"], a: 2, e: "960 ÷ 0.8 = 1,200." },
        { q: "Simple interest on Rs 8,000 at 5% a year for 3 years:", o: ["Rs 1,000", "Rs 1,200", "Rs 1,260", "Rs 400"], a: 1, e: "8,000 × 5 × 3 ÷ 100 = 1,200." },
        { q: "Compound interest on Rs 10,000 at 10% a year for 2 years:", o: ["Rs 2,000", "Rs 2,100", "Rs 2,200", "Rs 1,100"], a: 1, e: "10,000 × 1.21 = 12,100 → interest 2,100." },
        { q: "Marked price Rs 1,500, discount 20%, cost price Rs 1,000. Profit %?", o: ["15%", "20%", "25%", "30%"], a: 1, e: "SP = 1,200. Profit 200 on cost 1,000 = 20%." },
        { q: "At 10% simple interest, money doubles in:", o: ["5 years", "8 years", "10 years", "12 years"], a: 2, e: "Interest must equal P: R × T = 100 → T = 10." }
      ]
    },
    {
      id: "q-geometry", title: "Geometry: angles, shapes, areas",
      intro: "Geometry in HAT is mostly a handful of facts used again and again. Learn the facts and draw a quick sketch for every question.",
      html: `
<h2>Angles</h2>
<ul><li>A straight line = <b>180°</b>. All the way round a point = <b>360°</b>.</li>
<li>Vertically opposite angles (an X shape) are equal.</li>
<li>Parallel lines cut by a line: corresponding and alternate angles are equal; angles on the same side add to 180°.</li></ul>
<h2>Triangles</h2>
<ul><li>Angles add to <b>180°</b>.</li>
<li>Exterior angle = sum of the two opposite interior angles.</li>
<li>Isosceles: two equal sides, two equal angles. Equilateral: all 60°.</li>
<li><b>Pythagoras</b> (right angle only): a² + b² = c², c is the longest side. Learn the triples: <b>3-4-5, 5-12-13, 8-15-17, 7-24-25</b> and their multiples (6-8-10, 9-12-15).</li></ul>
<h2>Polygons</h2>
<div class="formula">sum of interior angles = (n − 2) × 180°<br>each angle of a regular polygon = (n − 2) × 180° ÷ n</div>
<p>Hexagon (6 sides): 4 × 180 = 720°, each 120°.</p>
<h2>Areas, perimeters and volumes</h2>
<table><tr><th>Shape</th><th>Area</th><th>Perimeter</th></tr>
<tr><td>Rectangle</td><td>length × width</td><td>2(l + w)</td></tr>
<tr><td>Square</td><td>side², or diagonal² ÷ 2</td><td>4 × side</td></tr>
<tr><td>Triangle</td><td>½ × base × height</td><td>sum of sides</td></tr>
<tr><td>Circle</td><td>πr²</td><td>2πr</td></tr>
<tr><td>Trapezium</td><td>½ × (a + b) × height</td><td>sum of sides</td></tr></table>
<p>Use π = 22/7 when the radius is a multiple of 7. Cube volume = side³; cuboid = l × w × h.</p>
<h2>Similar shapes</h2>
<p>If the sides are in ratio k, areas are in ratio <b>k²</b> and volumes in <b>k³</b>. Sides 2 : 3 → areas 4 : 9.</p>
<div class="box ex"><b class="t">Worked example</b>A rectangle has a perimeter of 30 cm and a length of 9 cm. Find its area.
<details><summary>Show solution</summary>2(l + w) = 30 → l + w = 15 → w = 6. Area = 9 × 6 = <b>54 cm²</b>.</details></div>
<div class="box trap"><b class="t">Trap</b>Using Pythagoras in a triangle with no right angle, or forgetting the ½ in a triangle’s area.</div>`,
      quiz: [
        { q: "Two angles of a triangle are 50° and 70°. The third is:", o: ["50°", "60°", "70°", "80°"], a: 1, e: "180 − 120 = 60." },
        { q: "A right triangle has legs 6 and 8. The hypotenuse is:", o: ["9", "10", "12", "14"], a: 1, e: "6-8-10 is the 3-4-5 triple doubled." },
        { q: "Area of a circle with radius 14 (π = 22/7):", o: ["88", "308", "616", "1,232"], a: 2, e: "22/7 × 14 × 14 = 22 × 2 × 14 = 616." },
        { q: "Each interior angle of a regular hexagon is:", o: ["108°", "120°", "135°", "144°"], a: 1, e: "(6 − 2) × 180 ÷ 6 = 120." },
        { q: "Two similar triangles have sides in ratio 2 : 3. Their areas are in ratio:", o: ["2 : 3", "4 : 9", "8 : 27", "4 : 6"], a: 1, e: "Square the side ratio: 4 : 9." },
        { q: "A rectangle has perimeter 30 and length 9. Its area is:", o: ["45", "54", "63", "81"], a: 1, e: "Width 6 → 9 × 6 = 54." },
        { q: "An exterior angle of a triangle is 110°. One opposite interior angle is 45°. The other is:", o: ["55°", "65°", "70°", "25°"], a: 1, e: "110 = 45 + x → x = 65." },
        { q: "The volume of a cube with side 4 cm is:", o: ["16", "48", "64", "96"], a: 2, e: "4³ = 64." }
      ]
    },
    {
      id: "q-clocks", title: "Clocks and calendars",
      intro: "Clock questions look scary but use one formula. Calendar questions use the number 7.",
      html: `
<h2>Angle between the hands</h2>
<div class="box idea"><b class="t">Why the formula works</b>The minute hand moves 6° a minute (360° ÷ 60). The hour hand moves 30° an hour, which is 0.5° a minute. The gap between them gives the formula.</div>
<div class="formula">angle = |30 × H − 5.5 × M|    (if over 180°, take 360 minus it)</div>
<div class="box steps"><b class="t">Steps for 9:20</b><ol>
<li>30 × 9 = 270.</li><li>5.5 × 20 = 110.</li><li>|270 − 110| = <b>160°</b>. It is under 180°, so that’s the answer.</li></ol></div>
<div class="box ex"><b class="t">Worked example</b>What is the angle at 3:30?
<details><summary>Show solution</summary>30 × 3 = 90; 5.5 × 30 = 165; |90 − 165| = <b>75°</b>. (Not 90°: at 3:30 the hour hand has moved halfway towards 4.)</details></div>
<h2>Calendars</h2>
<div class="box steps"><b class="t">Steps: what day is it N days later?</b><ol>
<li>Divide N by 7 and keep the remainder.</li>
<li>Move forward that many days.</li>
<li>Monday + 100 days: 100 = 14 × 7 + 2 → 2 days after Monday = <b>Wednesday</b>.</li></ol></div>
<p>A normal year has 365 days = 52 weeks + 1 day, so the same date moves one weekday forward next year (two in a leap year).</p>
<div class="box trap"><b class="t">Trap</b>Forgetting that the hour hand moves between the numbers. At 3:30 it is not on the 3.</div>`,
      quiz: [
        { q: "The angle between the hands at 3:00 is:", o: ["60°", "75°", "90°", "120°"], a: 2, e: "|90 − 0| = 90." },
        { q: "The angle at 3:30 is:", o: ["60°", "75°", "90°", "105°"], a: 1, e: "|90 − 165| = 75." },
        { q: "The angle at 9:20 is:", o: ["140°", "150°", "160°", "170°"], a: 2, e: "|270 − 110| = 160." },
        { q: "The angle at 12:30 is:", o: ["150°", "165°", "180°", "195°"], a: 1, e: "|0 − 165| = 165." },
        { q: "Today is Monday. What day is it 100 days from now?", o: ["Tuesday", "Wednesday", "Thursday", "Friday"], a: 1, e: "100 ÷ 7 leaves 2 → Monday + 2 = Wednesday." }
      ]
    },
    {
      id: "q-numbers", title: "Number properties",
      intro: "Primes, factors, LCM, HCF, remainders and last digits. Small facts that show up every year.",
      html: `
<h2>Primes up to 50</h2>
<p class="f">2 3 5 7 11 13 17 19 23 29 31 37 41 43 47</p>
<p>1 is not prime. 2 is the only even prime.</p>
<h2>LCM and HCF</h2>
<div class="box steps"><b class="t">Steps (prime factors)</b><ol>
<li>Break each number into primes: 12 = 2² × 3, 18 = 2 × 3².</li>
<li><b>HCF</b> (biggest common factor): lowest power of the shared primes → 2 × 3 = <b>6</b>.</li>
<li><b>LCM</b> (smallest common multiple): highest power of every prime → 2² × 3² = <b>36</b>.</li></ol></div>
<div class="formula">first number × second number = HCF × LCM</div>
<p>LCM answers “when do things happen together again?” (bells, buses). HCF answers “biggest equal pieces”.</p>
<h2>Last digit of a big power</h2>
<div class="box steps"><b class="t">Steps: last digit of 7²³</b><ol>
<li>Last digits of powers repeat every 4: 7 → 7, 9, 3, 1, 7, 9, 3, 1…</li>
<li>Divide the power by 4: 23 ÷ 4 leaves 3.</li>
<li>Take the 3rd in the cycle: <b>3</b>. (Remainder 0 means the last one in the cycle.)</li></ol>
Cycles: 2 → 2 4 8 6 · 3 → 3 9 7 1 · 7 → 7 9 3 1 · 8 → 8 4 2 6 · 4 → 4 6 · 9 → 9 1 · 0, 1, 5, 6 never change.</div>
<h2>Odd and even</h2>
<p>even + even = even · odd + odd = even · even + odd = odd · anything × even = even.</p>
<div class="box trap"><b class="t">Trap</b>Mixing up LCM and HCF. The LCM is at least as big as the largest number; the HCF is at most the smallest.</div>`,
      quiz: [
        { q: "LCM of 12 and 18:", o: ["6", "36", "72", "216"], a: 1, e: "2² × 3² = 36." },
        { q: "HCF of 36 and 48:", o: ["6", "8", "12", "24"], a: 2, e: "36 = 2² × 3², 48 = 2⁴ × 3 → 2² × 3 = 12." },
        { q: "Last digit of 7²³:", o: ["1", "3", "7", "9"], a: 1, e: "23 ÷ 4 leaves 3 → 3rd in (7, 9, 3, 1) = 3." },
        { q: "Remainder when 100 is divided by 7:", o: ["1", "2", "3", "5"], a: 1, e: "7 × 14 = 98 → remainder 2." },
        { q: "Smallest number divisible by 6, 8 and 12:", o: ["24", "48", "72", "96"], a: 0, e: "LCM(6, 8, 12) = 24." },
        { q: "Two numbers have HCF 4 and LCM 48. One is 12. The other is:", o: ["8", "16", "24", "36"], a: 1, e: "12 × x = 4 × 48 = 192 → x = 16." },
        { q: "How many prime numbers are between 10 and 30?", o: ["5", "6", "7", "8"], a: 1, e: "11, 13, 17, 19, 23, 29 → 6." }
      ]
    },
    {
      id: "q-probability", title: "Probability and counting",
      intro: "Probability is “how many good outcomes out of all possible outcomes”.",
      html: `
<div class="formula">probability = favourable outcomes ÷ total outcomes</div>
<h2>What you need to know about the objects</h2>
<ul><li>Coin: 2 sides. Two coins: 4 outcomes (HH, HT, TH, TT). Three coins: 8.</li>
<li>Die: 6 faces. Two dice: 36 outcomes.</li>
<li>Deck of cards: 52 cards, 4 suits of 13, 4 kings, 26 red.</li></ul>
<h2>AND, OR, AT LEAST ONE</h2>
<ul><li><b>AND</b> (both happen): multiply. Two heads = 1/2 × 1/2 = 1/4.</li>
<li><b>OR</b> (either, can’t both happen): add.</li>
<li><b>At least one</b>: 1 − P(none). At least one head in 3 tosses = 1 − 1/8 = 7/8.</li></ul>
<h2>Counting</h2>
<div class="formula">arrange n different things in a row = n! = n × (n − 1) × … × 1<br>choose r from n (order doesn’t matter) = n! ÷ (r! × (n − r)!)</div>
<p>3! = 6, 4! = 24, 5! = 120. Choose 2 from 6 = (6 × 5) ÷ (2 × 1) = 15.</p>
<div class="box ex"><b class="t">Worked example</b>A bag has 3 red and 5 blue balls. One is picked. Probability it is red?
<details><summary>Show solution</summary>Total = 8, red = 3 → <b>3/8</b>.</details></div>
<div class="box trap"><b class="t">Trap</b>Using arrangements when the order doesn’t matter (choosing a team). A team of Ali and Sara is the same as Sara and Ali.</div>`,
      quiz: [
        { q: "A die is rolled. Probability of an even number?", o: ["1/6", "1/3", "1/2", "2/3"], a: 2, e: "2, 4, 6 → 3/6 = 1/2." },
        { q: "Two coins are tossed. Probability both are heads?", o: ["1/2", "1/3", "1/4", "3/4"], a: 2, e: "1/2 × 1/2 = 1/4." },
        { q: "A bag has 3 red and 5 blue balls. Probability of red?", o: ["3/5", "3/8", "5/8", "1/3"], a: 1, e: "3 out of 8." },
        { q: "In how many ways can the letters of CAT be arranged?", o: ["3", "6", "9", "27"], a: 1, e: "3! = 6." },
        { q: "In how many ways can 2 people be chosen from 6?", o: ["12", "15", "30", "36"], a: 1, e: "6 × 5 ÷ 2 = 15." },
        { q: "Probability of at least one head in 3 coin tosses?", o: ["1/2", "3/4", "7/8", "1/8"], a: 2, e: "1 − 1/8 = 7/8." },
        { q: "One card is drawn from a full deck. Probability it is a king?", o: ["1/4", "1/13", "1/26", "1/52"], a: 1, e: "4/52 = 1/13." }
      ]
    },
    {
      id: "q-data", title: "Reading tables and graphs",
      intro: "Some questions give a small table or chart and ask about it. The maths is easy; the risk is misreading.",
      html: `
<div class="box steps"><b class="t">Steps</b><ol>
<li>Read the title, the units (thousands? %?) and the labels before reading any question.</li>
<li>Read the question, then go to only the row or column it needs.</li>
<li>Estimate first. If the options are far apart, you are done.</li></ol></div>
<h2>Practice table: a shop’s sales (units)</h2>
<table><tr><th>Month</th><th>Jan</th><th>Feb</th><th>Mar</th><th>Apr</th><th>May</th></tr>
<tr><td>Units sold</td><td>120</td><td>150</td><td>90</td><td>180</td><td>160</td></tr></table>
<div class="box ex"><b class="t">Worked example</b>By what percentage did sales grow from March to April?
<details><summary>Show solution</summary>Change = 180 − 90 = 90. Old = 90. 90 ÷ 90 = 1 → <b>100%</b>.</details></div>
<div class="box trap"><b class="t">Trap</b>Ignoring units. If a chart says “in thousands”, 120 means 120,000.</div>`,
      quiz: [
        { q: "Using the table: total units sold January to May?", o: ["650", "700", "720", "750"], a: 1, e: "120 + 150 + 90 + 180 + 160 = 700." },
        { q: "Average monthly sales?", o: ["130", "140", "150", "160"], a: 1, e: "700 ÷ 5 = 140." },
        { q: "Percentage increase from March to April?", o: ["50%", "90%", "100%", "200%"], a: 2, e: "(180 − 90) ÷ 90 = 100%." },
        { q: "April’s share of total sales is about:", o: ["18%", "22%", "26%", "30%"], a: 2, e: "180 ÷ 700 ≈ 0.257 → about 26%." },
        { q: "Which month had the biggest drop from the month before?", o: ["February", "March", "May", "April"], a: 1, e: "Feb → Mar: 150 → 90, a drop of 60. May only dropped 20." }
      ]
    }
  );
})();
