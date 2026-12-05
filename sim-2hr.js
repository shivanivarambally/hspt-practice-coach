/* Full 2-Hour HSPT Simulation.
   Real HSPT: 298 questions in ~141 minutes. This version keeps the real per-question pace
   for each section and uses ~85% of the question count (250 questions, ~119 minutes),
   with a 5-minute break after Reading, as on many test days.
   Load after the main script in index.html: it adds one test to T and two small extensions
   (per-question reading passages and a break screen). */
(function(){
  // Deterministic shuffle so the answer order is the same every time the page loads.
  let seed=20261205;
  function rnd(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
  const fmt=v=>typeof v==='number'?String(+v.toFixed(6)):v;
  function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  const money=v=>'$'+v.toFixed(2);
  // q: correct answer first; choices are shuffled (seeded) so the key is spread across A–D.
  function q(stem,correct,wrong,why,passage){
    const opts=[correct,...wrong].map(fmt);
    shuffle(opts);
    const item=[stem,opts,'ABCD'[opts.indexOf(fmt(correct))],why||''];
    if(passage)item[4]=passage;
    return item;
  }
  // qf: fixed choice order with an explicit key (logic items, "No mistakes" items).
  const NM='No mistakes';
  function qf(stem,opts,key,why){
    if(opts[3]!==NM)return [stem,opts,key,why||''];
    const first=opts.slice(0,3),right=key==='D'?null:first['ABC'.indexOf(key)];shuffle(first);
    return [stem,[...first,NM],right===null?'D':'ABC'[first.indexOf(right)],why||''];
  }
  const syn=w=>`Which word means the same as <b>${w}</b>?`;
  const ant=w=>`Which word means the opposite of <b>${w}</b>?`;
  const odd='Which word does <b>not</b> belong with the others?';
  const logic=(a,b,c)=>`${a} ${b} ${c}<br><br>If the first two statements are true, the third is`;
  const TFU=['true','false','uncertain'];
  const series=s=>`Look at this series: ${s}. What number should come next?`;
  const cmp=s=>`Examine (a), (b), and (c) and find the best answer.<br>${s}`;
  const usage='Look for errors in capitalization, punctuation, or usage. If there is no mistake, choose D.';
  const spell='Look for errors in spelling. If there is no mistake, choose D.';
  const vocab=(phrase)=>`Choose the word that means the same or about the same as the underlined word.<br><br>${phrase}`;

  const verbal=[
    q(syn('candid'),'frank',['secretive','careful','brief']),
    q(syn('benevolent'),'kind',['wealthy','cruel','wise']),
    q(syn('tenacious'),'persistent',['fragile','lazy','curious']),
    q(syn('lethargic'),'sluggish',['energetic','nervous','talkative']),
    q(syn('ominous'),'threatening',['cheerful','enormous','familiar']),
    q(syn('scrutinize'),'examine',['ignore','scribble','approve']),
    q(syn('eloquent'),'articulate',['elegant','quiet','rude'],'Eloquent means well-spoken; “elegant” only looks similar.'),
    q(syn('frugal'),'thrifty',['wasteful','fragile','fruitful']),
    q(syn('ambivalent'),'undecided',['ambitious','confident','hostile']),
    q(syn('impeccable'),'flawless',['impatient','damaged','ordinary']),
    q(syn('ephemeral'),'short-lived',['eternal','ghostly','important']),
    q(syn('diligent'),'hardworking',['delicate','careless','intelligent']),
    q(ant('abundant'),'scarce',['plentiful','distant','ancient'],'Watch for the synonym trap (plentiful).'),
    q(ant('reluctant'),'eager',['hesitant','slow','quiet']),
    q(ant('conceal'),'reveal',['hide','protect','collect']),
    q(ant('novice'),'expert',['beginner','student','rival']),
    q(ant('hostile'),'friendly',['aggressive','tired','foreign']),
    q(ant('obscure'),'famous',['unclear','ancient','hidden']),
    q(ant('tranquil'),'turbulent',['peaceful','gentle','sleepy']),
    q(ant('augment'),'diminish',['increase','argue','repair']),
    q('Author is to novel as composer is to _____.','symphony',['orchestra','piano','conductor']),
    q('Thermometer is to temperature as odometer is to _____.','distance',['speed','fuel','time'],'An odometer measures distance; a speedometer measures speed.'),
    q('Famine is to food as drought is to _____.','water',['heat','crops','desert']),
    q('Bark is to tree as _____ is to orange.','peel',['juice','seed','fruit']),
    q('Timid is to bold as humble is to _____.','arrogant',['modest','shy','kind']),
    q('Hammer is to carpenter as scalpel is to _____.','surgeon',['hospital','knife','patient']),
    q('Puppy is to dog as gosling is to _____.','goose',['duck','swan','chick']),
    q('Whisper is to shout as drizzle is to _____.','downpour',['rain','cloud','mist']),
    q('Glacier is to ice as dune is to _____.','sand',['desert','wind','rock']),
    q('Ravenous is to hungry as exhausted is to _____.','tired',['energetic','bored','sick'],'Ravenous is extremely hungry; exhausted is extremely tired.'),
    q('Cartographer is to map as architect is to _____.','blueprint',['hammer','city','brick']),
    q('Pen is to write as knife is to _____.','cut',['sharp','kitchen','fork']),
    qf(logic('Maria is taller than Jon.','Jon is taller than Lee.','Maria is taller than Lee.'),TFU,'A'),
    qf(logic('All of the red marbles are large.','Some of the large marbles are smooth.','Some red marbles are smooth.'),TFU,'C','The smooth large marbles might not be red.'),
    qf(logic('Store X sells more books than Store Y.','Store Z sells fewer books than Store Y.','Store Z sells more books than Store X.'),TFU,'B'),
    qf(logic('Every member of the chess club is in seventh grade.','Ana is in seventh grade.','Ana is a member of the chess club.'),TFU,'C','Not every seventh grader has to be in the club.'),
    qf(logic('Train A left before Train B.','Train C left after Train B.','Train C left before Train A.'),TFU,'B'),
    qf(logic('No fish in the pond are orange.','Some fish in the pond are spotted.','Some spotted fish in the pond are not orange.'),TFU,'A'),
    qf(logic('Ken’s score was higher than Ray’s.','Tom’s score was higher than Ray’s.','Ken’s score was higher than Tom’s.'),TFU,'C'),
    qf(logic('Box P weighs more than Box Q.','Box R weighs more than Box P.','Box Q weighs less than Box R.'),TFU,'A'),
    qf(logic('All glorps are blue.','No blue things are flinks.','Some glorps are flinks.'),TFU,'B'),
    q(odd,'trumpet',['violin','cello','harp'],'The others are string instruments.'),
    q(odd,'morose',['ecstatic','elated','jubilant']),
    q(odd,'triangle',['square','rhombus','trapezoid'],'The others have four sides.'),
    q(odd,'liter',['inch','yard','mile'],'The others measure length.'),
    q(odd,'gullible',['skeptical','doubtful','dubious']),
    q(odd,'earthquake',['hurricane','tornado','blizzard'],'The others are kinds of weather.'),
    q(odd,'fable',['biography','memoir','autobiography'],'The others are true stories about real lives.'),
    q(odd,'indigo',['scarlet','crimson','maroon'],'The others are shades of red.'),
    q(odd,'bellow',['whisper','murmur','mutter'],'The others are quiet ways of speaking.'),
  ];

  const quant=[
    q(series('4, 9, 14, 19'),24,[23,25,29]),
    q(series('3, 6, 12, 24'),48,[36,30,42]),
    q(series('81, 27, 9, 3'),1,[0,2,6]),
    q(series('2, 5, 11, 23'),47,[46,35,45],'Each term is doubled, then 1 is added.'),
    q(series('1, 4, 9, 16, 25'),36,[30,35,49]),
    q(series('50, 47, 43, 38'),32,[33,34,31],'Subtract 3, 4, 5, then 6.'),
    q(series('5, 10, 8, 16, 14'),28,[12,18,30],'Alternate ×2 and −2.'),
    q(series('7, 14, 10, 20, 16'),32,[12,24,36],'Alternate ×2 and −4.'),
    q(series('1, 1, 2, 3, 5, 8'),13,[11,12,16],'Each term is the sum of the two before it.'),
    q('What number is missing from the series 6, ___, 24, 48, 96?',12,[18,16,14]),
    q('Look at this series: A3, C6, E9, G12. What comes next?','I15',['H15','I14','J15']),
    q(series('100, 95, 85, 70'),50,[55,45,60],'Subtract 5, 10, 15, then 20.'),
    q(series('2, 6, 4, 12, 10'),30,[8,20,28],'Alternate ×3 and −2.'),
    q(series('½, 1, 2, 4'),8,[6,5,16]),
    q(series('9, 18, 21, 42, 45'),90,[48,84,92],'Alternate ×2 and +3.'),
    q(series('64, 32, 34, 17, 19'),9.5,[21,8.5,38],'Alternate ÷2 and +2.'),
    q('What number is 7 more than ¼ of 48?',48/4+7,[12,15,55]),
    q('What number is 40% of ⅗ of 200?',0.4*(3/5)*200,[80,120,24]),
    q('What number divided by 6 is 3 less than 10?',(10-3)*6,[7,13,48]),
    q('What number is 5 less than the product of 6 and 9?',6*9-5,[59,45,54]),
    q('If 15% of a number is 27, what is the number?',27/0.15,[4.05,162,210],'Divide: 27 ÷ 0.15 = 180. Check: 15% of 180 is 27.'),
    q('⅜ of what number is 24?',24*8/3,[9,72,48]),
    q('What number is ⅓ of the sum of 17 and 22?',(17+22)/3,[39,11,15]),
    q('The square of 6 is how much greater than 3 cubed?',36-27,[3,18,0]),
    q('What number, when multiplied by 4 and then increased by 5, equals 49?',(49-5)/4,[13.5,12,10]),
    q('20% of 150 is what percent of 60?','50%',['30%','20%','25%'],'20% of 150 = 30, and 30 is half of 60.'),
    q('What number is 12 less than 3 times 15?',3*15-12,[57,39,31]),
    q('Twice what number is 10 more than 22?',(22+10)/2,[32,6,17]),
    q('What is ⅔ of ¾ of 96?',(2/3)*(3/4)*96,[72,64,54]),
    q('What number is 9 more than the average of 14, 20, and 26?',(14+20+26)/3+9,[11,20,69]),
    q('If 6 is added to a number and the result is divided by 4, the answer is 7. What is the number?',7*4-6,[34,28,1]),
    q('What number is 25% more than 64?',64*1.25,[16,89,48]),
    q(cmp('(a) 3² + 4² &nbsp; (b) 5² &nbsp; (c) (3 + 4)²'),'(a) and (b) are equal, and both are less than (c)',['(a) is greater than (b), and (b) is greater than (c)','(a), (b), and (c) are equal','(a) is less than (b), and (b) is less than (c)'],'25, 25, and 49.'),
    q(cmp('(a) 0.4 × 50 &nbsp; (b) ¼ of 80 &nbsp; (c) 25% of 60'),'(a) and (b) are equal, and both are greater than (c)',['(c) is greater than (a)','(a), (b), and (c) are equal','(b) is greater than (a)'],'20, 20, and 15.'),
    q(cmp('(a) ⅔ &nbsp; (b) 0.65 &nbsp; (c) ⅝'),'(a) is greater than (b), and (b) is greater than (c)',['(b) is greater than (a), and (a) is greater than (c)','(c) is greater than (b), and (b) is greater than (a)','(a) and (b) are equal, and both are greater than (c)'],'0.667, 0.65, and 0.625.'),
    q(cmp('(a) 10% of 90 &nbsp; (b) 90% of 10 &nbsp; (c) 9'),'(a), (b), and (c) are equal',['(a) is greater than (b), and (b) equals (c)','(a) is less than (b), and (b) is less than (c)','(c) is greater than (a), and (a) equals (b)']),
    q(cmp('(a) (−2)³ &nbsp; (b) (−2)² &nbsp; (c) −2²'),'(b) is greater than (c), and (c) is greater than (a)',['(a) and (c) are equal, and both are less than (b)','(b) and (c) are equal, and both are greater than (a)','(c) is greater than (b), and (b) is greater than (a)'],'−8, 4, and −4. In −2², only the 2 is squared.'),
    q(cmp('A square has sides of 6 cm.<br>(a) its perimeter in cm &nbsp; (b) its area in sq cm &nbsp; (c) the perimeter, in cm, of an 8 cm by 4 cm rectangle'),'(a) and (c) are equal, and both are less than (b)',['(a), (b), and (c) are equal','(b) is less than (a), and (a) equals (c)','(a) is less than (c), and (c) is less than (b)'],'24, 36, and 24.'),
    q(cmp('(a) the diameter of a circle with radius 5 &nbsp; (b) the side of a square with perimeter 40 &nbsp; (c) the radius of a circle with diameter 20'),'(a), (b), and (c) are equal',['(a) is greater than (b), and (b) is greater than (c)','(a) and (b) are equal, and both are greater than (c)','(c) is greater than (a), and (a) equals (b)']),
    q(cmp('A right triangle has legs 6 and 8.<br>(a) the hypotenuse &nbsp; (b) the sum of the legs minus 4 &nbsp; (c) the shorter leg plus 3'),'(a) and (b) are equal, and both are greater than (c)',['(a) is greater than (b), and (b) is greater than (c)','(c) is greater than (a)','(a), (b), and (c) are equal'],'10, 10, and 9.'),
    q(cmp('(a) minutes in 3 hours &nbsp; (b) seconds in 3 minutes &nbsp; (c) hours in 7 days'),'(a) and (b) are equal, and both are greater than (c)',['(a), (b), and (c) are equal','(c) is greater than (a)','(b) is greater than (a)'],'180, 180, and 168.'),
    q(cmp('(a) ½ + ⅓ &nbsp; (b) 1 − ¼ &nbsp; (c) ⅚'),'(a) and (c) are equal, and both are greater than (b)',['(a), (b), and (c) are equal','(b) is greater than (a)','(a) is greater than (c), and (c) is greater than (b)'],'⅚, ¾, and ⅚.'),
    q(cmp('Two angles of a triangle measure 50° and 60°.<br>(a) the third angle &nbsp; (b) the supplement of a 110° angle &nbsp; (c) 75°'),'(c) is greater than (a), and (a) equals (b)',['(a) is greater than (c)','(a), (b), and (c) are equal','(b) is greater than (c)'],'70°, 70°, and 75°.'),
    q(cmp('(a) 15% of 80 &nbsp; (b) 80% of 15 &nbsp; (c) 12.5'),'(c) is greater than both (a) and (b)',['(a) is greater than (b)','(a), (b), and (c) are equal','(a) is greater than (c)'],'12, 12, and 12.5.'),
  ];

  const P1=`<b>Passage 1</b><br>Tardigrades, sometimes called water bears or moss piglets, are microscopic animals rarely longer than a millimeter. Under a microscope they look almost comical: a plump body, eight stubby legs tipped with claws, and a slow, lumbering walk that earned them their nickname. Yet these tiny creatures are among the toughest animals known to science.<br><br>When its surroundings dry out, a tardigrade can pull in its legs, lose nearly all the water in its body, and curl into a shriveled state called a tun. In this condition its metabolism slows almost to a stop. A tun can survive temperatures far below freezing, high doses of radiation, and even the vacuum of space; in 2007, researchers sent tardigrades into orbit, and some survived the trip. When water returns, a tun can revive within hours and go about its business as if nothing had happened.<br><br>Scientists are curious about how tardigrades accomplish this. One clue lies in special proteins that seem to form a glass-like gel inside their cells as they dry, holding delicate structures in place until water returns. Some researchers hope that understanding these proteins could one day help preserve vaccines and medicines without refrigeration.<br><br>Still, tardigrades are not indestructible. In their active state they are no hardier than many other small animals, and most species live in ordinary places such as damp moss, leaf litter, and pond mud. Their remarkable survival skills appear only when they need them most.`;
  const P2=`<b>Passage 2</b><br>On January 15, 1919, an unusually warm winter day in Boston, a huge steel tank near the waterfront burst open. It held more than two million gallons of molasses, a thick, sticky syrup. A brown wave, by some accounts 25 feet high, rushed through the streets of the North End, knocking buildings off their foundations and trapping people and horses. Twenty-one people died and about 150 were injured.<br><br>Molasses might seem harmless, but its sheer weight and thickness made it deadly. Rescuers struggled to wade through the waist-deep syrup. As evening came and the air cooled, the molasses grew even thicker, making the rescue harder still.<br><br>Investigations revealed that the tank had been built hastily and never properly tested. Neighbors had reported that it leaked so badly that families collected the drips for their kitchens; the company’s response was to paint the tank brown so the leaks would be less noticeable. After years of hearings, a court ruled that the company was responsible for the disaster.<br><br>The flood had a lasting effect. In the years that followed, Massachusetts and other states began requiring that plans for large structures be checked and signed by qualified engineers. A tragedy that sounds almost absurd today helped establish rules that still protect people.`;
  const P3=`<b>Passage 3</b><br>Nadia had rehearsed the speech so many times that the words had worn smooth, like stones in a creek. She could recite it in the shower, on the bus, even half asleep. But standing backstage now, listening to the murmur of three hundred people in the auditorium, she found that her memory had become a locked room.<br><br>“You look like you swallowed a bee,” said Mr. Okafor, the drama teacher, appearing beside her with a clipboard.<br><br>“I can’t remember the first line,” Nadia whispered. “I can’t remember any of it.”<br><br>Mr. Okafor didn’t seem alarmed. He tapped the clipboard against his palm. “Do you know what the audience wants? They want you to do well. Every single one of them. Nobody out there is hoping you’ll trip.” He paused. “And you don’t need the first line yet. You only need the first step.”<br><br>It was such a strange thing to say that Nadia almost laughed. Then the stage manager waved, and before she could argue, her feet were carrying her into the light. She reached the microphone, looked out at the sea of faces, and spotted her little brother in the third row, holding up a sign with her name misspelled in purple marker.<br><br>The first line arrived on its own, as if it had simply been waiting for her to show up.`;
  const P4=`<b>Passage 4</b><br>Louis Braille was three years old when an accident in his father’s leather workshop in France injured one of his eyes. Infection soon spread, and by age five he was completely blind. At ten he won a place at the Royal Institute for Blind Youth in Paris. The school’s few books used large raised letters, which made them heavy, expensive, and slow to read.<br><br>In 1821 a former army captain named Charles Barbier visited the school to demonstrate “night writing,” a code of raised dots meant to let soldiers share messages in the dark without lighting a lamp. Barbier’s cells could be twelve dots high, and they stood for sounds rather than letters, which made the system cumbersome. Braille, then twelve, saw promise in the idea but not in the design. Over the next three years he simplified it into a cell of just six dots, small enough to be felt with a single fingertip, so that a reader could recognize each letter at a touch.<br><br>Surprisingly, the institute did not officially adopt his system during his lifetime. Some teachers, most of them sighted, preferred raised letters that they could read themselves. Braille died in 1852; two years later, the school finally embraced his code, and it soon spread around the world.`;

  const reading=[
    q('The main purpose of Passage 1 is to','explain how a tiny animal survives extreme conditions',['argue that tardigrades should be studied in space','describe how to find tardigrades in moss','compare tardigrades with bears'],'',P1),
    q('According to the passage, a tun is','a dried, inactive state of a tardigrade',['a special protein inside tardigrade cells','a pond where tardigrades live','the claw on a tardigrade’s leg'],'',P1),
    q('As used in the first paragraph, “lumbering” most nearly means','moving heavily and clumsily',['moving quickly','carrying wood','sleeping deeply'],'',P1),
    q('Which is NOT mentioned as something a tun can survive?','being eaten by a predator',['extreme cold','radiation','the vacuum of space'],'',P1),
    q('Why does the author mention the 2007 experiment?','to give evidence of how hardy tuns are',['to show that tardigrades came from space','to explain how tardigrades were discovered','to suggest that space travel harms animals'],'',P1),
    q('According to the passage, the special proteins may help tardigrades by','holding cell structures in place while they are dry',['helping them swim faster','making their bodies larger','producing water inside their cells'],'',P1),
    q('Which statement would the author most likely agree with?','A tardigrade’s extreme toughness depends on its entering a special state.',['Active tardigrades can easily survive in space.','Tardigrades cannot live in ordinary environments.','Scientists fully understand how tardigrades survive.'],'The last paragraph says active tardigrades are no hardier than other small animals.',P1),
    q('The author’s attitude toward tardigrades is best described as','fascinated but realistic',['fearful','dismissive','angry'],'',P1),
    q('Based on the passage, a possible practical use of tardigrade research is','storing medicines without refrigeration',['building spacecraft','cleaning polluted ponds','growing moss indoors'],'',P1),
    q('Which is the best title for Passage 2?','A Sticky Disaster That Changed Building Rules',['How Molasses Is Made','Boston’s Warmest Winter','A History of the North End'],'',P2),
    q('According to the passage, why did the molasses become harder to move through in the evening?','The cooler air made it thicker.',['It mixed with seawater.','The tank released more molasses.','Rescuers blocked the streets.'],'',P2),
    q('The company painted the tank brown in order to','make its leaks less noticeable',['protect it from rust','match the color of the molasses','celebrate its opening'],'',P2),
    q('As used in the passage, “hastily” most nearly means','quickly and carelessly',['carefully','expensively','secretly'],'',P2),
    q('Which detail best supports the idea that the company ignored warning signs?','Families collected the leaking molasses for their kitchens.',['The day was unusually warm.','The wave may have been 25 feet high.','About 150 people were injured.'],'',P2),
    q('The phrase “sounds almost absurd” suggests that the author','recognizes that a flood of molasses may seem silly or unlikely',['doubts that the event really happened','believes the victims were careless','thinks the court ruling was unfair'],'',P2),
    q('According to the passage, one result of the disaster was that','states required engineers to check plans for large structures',['molasses was banned in Boston','the North End was turned into a park','the company built a larger tank'],'',P2),
    q('Passage 2 is organized mainly by','describing an event, then its causes, then its effects',['comparing two different disasters','listing events in reverse order','presenting arguments for and against a law'],'',P2),
    q('The comparison of Nadia’s speech to “stones in a creek” suggests that','she had practiced it until it felt very familiar',['the speech was about nature','the speech was heavy and difficult','she wrote the speech outdoors'],'',P3),
    q('The phrase “her memory had become a locked room” means that Nadia','could not reach what she had memorized',['had forgotten where the stage was','was trapped backstage','refused to speak to anyone'],'',P3),
    q('Mr. Okafor’s attitude toward Nadia’s problem is best described as','calm and reassuring',['impatient','worried','mocking'],'',P3),
    q('What does Mr. Okafor mean when he says, “You only need the first step”?','She should focus on starting rather than on the whole speech.',['She should practice her dance steps.','She needs to walk carefully onto the stage.','She should skip the first line.'],'',P3),
    q('Why does Nadia “almost laugh”?','Mr. Okafor’s advice seems unexpected.',['She sees her brother’s sign.','She remembers a joke from her speech.','She is embarrassed about tripping.'],'',P3),
    q('The sign held by Nadia’s brother most likely','reminds her that people in the audience are on her side',['shows that her brother cannot spell','distracts her from her speech','tells her what to say first'],'',P3),
    q('Which theme is best supported by the story?','Fear often shrinks once you take action.',['Practice is a waste of time.','Teachers should not interfere.','Family members are embarrassing.'],'',P3),
    q('The last sentence suggests that','Nadia’s memory returned once she began',['Nadia read the line from a note','someone whispered the line to her','Nadia changed her speech'],'',P3),
    q('Passage 4 is mainly about','how Louis Braille developed a reading system that eventually won acceptance',['how soldiers communicated at night','why leather workshops were dangerous','the history of the Royal Institute’s building'],'',P4),
    q('According to the passage, a drawback of the raised-letter books was that they were','heavy and slow to read',['too small to feel','written in a secret code','available only to soldiers'],'',P4),
    q('As used in the passage, “cumbersome” most nearly means','awkward and difficult to use',['lightweight','secret','inexpensive'],'',P4),
    q('What did Braille keep from Barbier’s system?','the idea of using raised dots',['cells twelve dots high','symbols that stand for sounds','messages for soldiers'],'',P4),
    q('Why was it important that a Braille cell could be felt with one fingertip?','A reader could recognize each letter with a single touch.',['Soldiers could read it in the dark.','It made the books heavier.','Sighted teachers could read it easily.'],'',P4),
    q('According to the passage, when did the institute officially adopt Braille’s system?','after Braille had died',['when Braille was fifteen','when Braille was twelve','when Braille first arrived at the school'],'It was adopted in 1854, two years after his death.',P4),
    q('The author uses the word “Surprisingly” to signal that','the school’s reaction was not what a reader might expect',['Braille’s system had a serious flaw','the teachers were also blind','Braille was surprised by Barbier’s visit'],'',P4),
    q('It can be inferred that some sighted teachers resisted Braille’s system because','they could not easily read it themselves',['it was too expensive to print','Barbier objected to it','it used large raised letters'],'',P4),
    q('Which of these events happened first?','Braille became completely blind.',['Braille entered the Royal Institute.','Barbier demonstrated night writing.','The institute adopted the six-dot code.'],'',P4),
    q(vocab('a <u>prudent</u> decision'),'wise',['hasty','popular','final']),
    q(vocab('a <u>vivid</u> memory'),'clear',['faint','painful','recent']),
    q(vocab('to <u>mend</u> the fence'),'repair',['paint','climb','remove']),
    q(vocab('a <u>feeble</u> excuse'),'weak',['clever','honest','lengthy']),
    q(vocab('to <u>commence</u> the ceremony'),'begin',['end','attend','celebrate']),
    q(vocab('a <u>vacant</u> lot'),'empty',['crowded','rented','large']),
    q(vocab('to <u>reprimand</u> the player'),'scold',['praise','replace','train']),
    q(vocab('an <u>arduous</u> climb'),'difficult',['brief','gentle','scenic']),
    q(vocab('a <u>meager</u> meal'),'scanty',['delicious','hearty','hurried']),
    q(vocab('to <u>alleviate</u> the pain'),'ease',['worsen','ignore','cause']),
    q(vocab('an <u>inevitable</u> outcome'),'unavoidable',['unlikely','unexpected','unfair']),
    q(vocab('a <u>docile</u> horse'),'gentle',['wild','fast','tired']),
    q(vocab('<u>concise</u> instructions'),'brief',['confusing','detailed','written']),
    q(vocab('to <u>verify</u> the facts'),'confirm',['question','forget','invent']),
    q(vocab('a <u>lucid</u> explanation'),'clear',['lengthy','lucky','foolish']),
    q(vocab('<u>obsolete</u> technology'),'outdated',['modern','expensive','complicated']),
    q(vocab('to <u>deter</u> thieves'),'discourage',['catch','invite','chase']),
    q(vocab('a <u>pensive</u> mood'),'thoughtful',['cheerful','angry','anxious']),
  ];

  const math=[
    q('−8 + 15 − (−6) =',-8+15+6,[1,-1,29].map(String).map(s=>s.replace('-','−'))),
    q('¾ + ⅚ =','1 7/12',['8/10','1 1/2','15/24']),
    q('0.25 × 0.4 =',0.25*0.4,[1,0.01,0.65]),
    q('Which of these is a prime number?',47,[51,57,49],'51 = 3 × 17, 57 = 3 × 19, 49 = 7 × 7.'),
    q('What is the greatest common factor of 36 and 60?',12,[6,180,4]),
    q('What is the least common multiple of 8 and 12?',24,[96,4,48]),
    q('Simplify: 2(3x − 4) − (x − 5)','5x − 3',['5x − 13','7x − 3','5x + 1'],'6x − 8 − x + 5 = 5x − 3. Distribute the minus sign to both terms.'),
    q('If 4x − 7 = 21, then x =',(21+7)/4,[3.5,6,8]),
    q('If 3(x + 2) = 2x + 11, what is x?',11-6,[17,1,9]),
    q('A shirt costs $40. It is marked down 20%, and then 5% sales tax is added to the sale price. What is the final cost?',money(40*0.8*1.05),[money(32),money(34),money(30.40)],'Sale price $32, then add 5% tax ($1.60). Do not stop after the first step.'),
    q('A recipe uses 3 cups of flour for every 2 cups of sugar. How many cups of flour are needed for 5 cups of sugar?',5*3/2,[6,10,3.33]),
    q('The average of four test scores is 85. Three of the scores are 80, 90, and 82. What is the fourth score?',85*4-(80+90+82),[85,84,92]),
    q('What is the area, in square centimeters, of a triangle with a base of 12 cm and a height of 7 cm?',12*7/2,[84,19,38]),
    q('A rectangle has a perimeter of 46 m and a length of 15 m. What is its area in square meters?',15*((46-30)/2),[345,240,128]),
    q('A circle has a diameter of 10 inches. Using π ≈ 3.14, what is its area in square inches?',3.14*25,[31.4,314,15.7],'Use the radius (5), not the diameter.'),
    q('What is the volume, in cubic centimeters, of a box 5 cm long, 4 cm wide, and 3 cm high?',5*4*3,[12,47,94]),
    q('A right triangle has legs that measure 9 and 12. How long is the hypotenuse?',Math.sqrt(81+144),[21,13,225]),
    q('Two angles of a triangle measure 47° and 68°. How many degrees is the third angle?',180-47-68,[115,75,245]),
    q('How many degrees is the supplement of a 35° angle?',180-35,[55,325,35]),
    q('Which fraction is equal to 0.375?','3/8',['3/75','5/8','3/7']),
    q('What is 7.2 × 10⁻³ written in standard form?',0.0072,[0.072,7200,0.00072]),
    q('2⁵ − 5² =',32-25,[0,3,22]),
    q('√144 + √81 =',12+9,[15,17,23]),
    q('What is the value of 3a² − b when a = −2 and b = 5?',3*4-5,['−17','31','41'],'a² = (−2)² = 4, so 3 × 4 − 5 = 7.'),
    q('A car travels 150 miles in 2.5 hours. At the same rate, how far will it travel in 4 hours?',150/2.5*4,[375,200,225]),
    q('Jen is 3 times as old as her brother. In 6 years, she will be twice as old as he will be. How old is Jen now?',18,[12,6,24],'Brother b: 3b + 6 = 2(b + 6), so b = 6 and Jen is 18. The question asks for Jen, not her brother.'),
    q('The ratio of boys to girls in a class is 4 : 5. There are 36 students. How many are girls?',36*5/9,[16,9,45]),
    q('A number increased by 30% is 78. What is the number?',78/1.3,[54.6,101.4,48],'Divide 78 by 1.30. Taking 30% off 78 gives 54.6, which is a trap.'),
    q('What is the median of 7, 3, 9, 4, 12, 6?',6.5,[6,7,9],'Put them in order: 3, 4, 6, 7, 9, 12. The middle two are 6 and 7.'),
    q('What is the mode of 4, 7, 7, 2, 9, 4, 7, 1?',7,[4,5.125,8]),
    q('A bag has 4 red, 6 blue, and 5 green marbles. What is the probability of drawing a blue marble?','2/5',['6/9','1/3','3/5']),
    q('Two coins are tossed. What is the probability that both land heads?','1/4',['1/2','1/3','3/4']),
    q('Solve for x: x/3 + 4 = 10',(10-4)*3,[2,42,6]),
    q('Which describes all values of x for which 2x − 5 > 9?','x > 7',['x > 2','x < 7','x > 14']),
    q('If y = 2x − 3, what is y when x = −4?','−11',['−5','5','11']),
    q('What is the slope of the line through (1, 2) and (4, 11)?','3',['1/3','9','−3']),
    q('(x + 3)(x − 2) =','x² + x − 6',['x² − x − 6','x² + x + 6','x² − 6']),
    q('How many minutes are in 3¾ hours?',3.75*60,[195,345,375]),
    q('How many square feet are in 2 square yards?',2*9,[6,12,36],'1 square yard = 3 ft × 3 ft = 9 square feet.'),
    q('On a map, 1 inch = 25 miles. Two towns are 3.4 inches apart on the map. How many miles apart are they?',3.4*25,[28.4,75,95]),
    q('Pens cost $1.35 each, or 4 for $4.80. How much is saved by buying 8 pens in packs of 4 instead of one at a time?',money(8*1.35-2*4.80),[money(0.60),money(1.80),money(9.60)]),
    q('A worker earns $15 per hour, plus 1.5 times that rate for each hour over 40 in a week. How much does she earn for working 46 hours?',money(40*15+6*22.5),[money(690),money(1035),money(825)]),
    q('What is 18% of 250?',0.18*250,[4.5,450,36]),
    q('Which of these is greatest?','5/7',['0.71','7/11','69%'],'5/7 ≈ 0.714, which is just above 0.71.'),
    q('The sum of three consecutive even integers is 78. What is the largest of the three?',28,[26,24,30],'24 + 26 + 28 = 78. The question asks for the largest.'),
    q('A cylinder has a radius of 3 and a height of 10. Using π ≈ 3.14, what is its volume?',+(3.14*9*10).toFixed(2),[94.2,188.4,2826]),
    q('5 notebooks cost $8.75. At the same price, how much do 8 notebooks cost?',money(8.75/5*8),[money(13.25),money(14.50),money(12.75)]),
    q('4 + 6 × 2 − 8 ÷ 4 =',4+12-2,[3,18,12],'Multiply and divide first: 4 + 12 − 2.'),
    q('A model car is built at a scale of 1 : 24. The real car is 16 feet long. How long is the model?','8 inches',['⅔ inch','16 inches','12 inches'],'16 ft = 192 in, and 192 ÷ 24 = 8.'),
    q('A store sells a jacket for $72, which is 20% more than the store paid for it. How much did the store pay?',money(72/1.2),[money(57.60),money(52),money(86.40)],'Paid × 1.2 = 72, so paid = 60. Subtracting 20% of $72 gives $57.60, which is a trap.'),
    q('A square has an area of 64 square inches. What is its perimeter in inches?',4*8,[16,8,256]),
    q('If a = 3 and b = −2, what is (a − b)²?',25,[1,5,13]),
    q('Lena reads 18 pages in 24 minutes. At that rate, how many pages can she read in 1 hour?',18/24*60,[36,42,72]),
    q('A train leaves at 9:45 a.m. and arrives at 2:20 p.m. How long is the trip?','4 hours 35 minutes',['5 hours 25 minutes','4 hours 25 minutes','5 hours 35 minutes']),
  ];

  const language=[
    qf(usage,['Neither of the twins were ready for the bus.','Each of the players brings a water bottle.','The coach and her assistant are meeting today.',NM],'A','Neither is singular: “Neither … was.”'),
    qf(usage,['My aunt lives in Denver, Colorado.','We visited the Grand Canyon last summer.','The team practices every tuesday.',NM],'C','Days of the week are capitalized.'),
    qf(usage,['Between you and me, the test seemed easy.','Sam and I finished the project early.','Please give the tickets to Rosa and I.',NM],'C','Use “me” after a preposition: “to Rosa and me.”'),
    qf(usage,['The box of crayons is on the shelf.','Everyone in the choir knows the song.','There are three reasons for the delay.',NM],'D'),
    qf(usage,['Its time to leave for the game.','The dog wagged its tail.','They’re bringing snacks.',NM],'A','It’s = it is.'),
    qf(usage,['The students voted, and the results were close.','I bought apples, oranges and, pears.','After lunch, we went outside.',NM],'B'),
    qf(usage,['She runs more faster than her brother.','The book was more interesting than the movie.','Of the two dogs, Max is the friendlier.',NM],'A','“More faster” uses two comparatives; say “faster.”'),
    qf(usage,['The group of hikers has reached the summit.','Mathematics is my favorite subject.','One of the windows were broken.',NM],'C','The subject is “one,” so use “was.”'),
    qf(usage,['I could of finished sooner.','He should have called.','We might have missed the bus.',NM],'A','“Could have,” never “could of.”'),
    qf(usage,['My brother said, “Let’s go to the park.”','Did you read “The Gift of the Magi”?','“Wait for me” shouted Ana.',NM],'C','A comma or exclamation point is needed after “me.”'),
    qf(usage,['Whose jacket is this?','Who’s coming to dinner?','The coach, who’s car was parked outside, waved.',NM],'C','Possessive: “whose car.”'),
    qf(usage,['She felt badly about missing the party.','He sang well.','The soup smells good.',NM],'A','After “felt” (a linking verb), use the adjective “bad.”'),
    qf(usage,['We study french and history on Mondays.','The Mississippi River is long.','My dad works for the Department of Transportation.',NM],'A','Languages are capitalized: French.'),
    qf(usage,['Running to the bus, my backpack fell open.','Running to the bus, I felt my backpack fall open.','The bus was late again.',NM],'A','The backpack was not running.'),
    qf(usage,['The committee has made its decision.','Either the teacher or the students are responsible.','Each of the boys has a locker.',NM],'D','With either/or, the verb agrees with the nearer subject (students → are).'),
    qf(usage,['Lay down and rest for a while.','The book is lying on the table.','She laid the plates on the table.',NM],'A','A person lies down; you lay an object.'),
    qf(usage,['The Smiths’ house is on the corner.','The childrens’ toys were everywhere.','James’s bike is new.',NM],'B','children’s'),
    qf(usage,['We need three things: flour, eggs, and milk.','The meeting starts at 3:00 p.m.','He asked if I was coming?',NM],'C','An indirect question ends with a period.'),
    qf(usage,['There going to the museum.','Their car is blue.','Put the bags over there.',NM],'A','They’re = they are.'),
    qf(usage,['Me and Carlos built the model.','Carlos and I built the model.','The model was built by Carlos and me.',NM],'A'),
    qf(usage,['Less people came than we expected.','There is less water in this glass.','Fewer students were absent today.',NM],'A','Use “fewer” for things you can count.'),
    qf(usage,['My grandmother was born on May 4, 1958, in Ohio.','Dear Mr. Patel,','The museum opens on saturday, June 3.',NM],'C'),
    qf(usage,['If I was taller, I could reach the shelf.','If it rains, we will stay home.','I wish I were at the beach.',NM],'A','For something untrue or imagined, use “If I were.”'),
    qf(usage,['She has already went to the store.','He has written three letters.','They had seen the movie before.',NM],'A','has gone'),
    qf(usage,['The dog barked loudly.','She did good on the quiz.','The pie tastes delicious.',NM],'B','did well'),
    qf(usage,['The principal’s office is down the hall.','Our principle concern is safety.','Honesty is an important principle.',NM],'B','principal = main'),
    qf(usage,['The weather affected our plans.','The medicine had no effect.','The rain will effect the game.',NM],'C','affect (verb), effect (noun)'),
    qf(usage,['We walked along the beach, the sun was setting.','We walked along the beach as the sun was setting.','The sun was setting; we walked along the beach.',NM],'A','A comma alone cannot join two complete sentences.'),
    qf(usage,['Neither the players nor the coach was late.','Everybody has finished the test.','The pair of scissors is missing.',NM],'D'),
    qf(usage,['The Pacific ocean is the largest ocean.','Mount Everest is in Asia.','We crossed the Golden Gate Bridge.',NM],'A','Pacific Ocean'),
    qf(spell,['The weather was beautiful.','We recieved a letter.','She was very generous.',NM],'B','received: i before e, except after c'),
    qf(spell,['It was a definate success.','He was embarrassed.','The restaurant was crowded.',NM],'A','definite'),
    qf(spell,['We need to seperate the papers.','The library is quiet.','Her necessary supplies arrived.',NM],'A','separate'),
    qf(spell,['The occurrence was rare.','I believe you.','The government passed a law.',NM],'D'),
    qf(spell,['She was accommodating to guests.','He is a familiar face.','The tomatos are ripe.',NM],'C','tomatoes'),
    qf(spell,['The comittee met on Friday.','It was a privilege.','Her conscience bothered her.',NM],'A','committee: double m, double t, double e'),
    qf(spell,['We arrived at the begining.','He achieved his goal.','The truly amazing show ended.',NM],'A','beginning'),
    qf(spell,['The neighbor’s dog barked.','We noticed the misspelled sign.','It was an exceptionally humorous story.',NM],'D'),
    qf(spell,['Please be curteous.','The parallel lines never meet.','The rhythm was catchy.',NM],'A','courteous'),
    qf(spell,['He was disappointed.','Tommorow is Saturday.','Her opinion matters.',NM],'B','tomorrow'),
    q('Choose the word that best completes the sentence: “Marta studied for weeks; _____, she felt confident on test day.”','therefore',['however','otherwise','nevertheless']),
    q('Choose the best transition: “Many people think bats are blind. _____, most bats can see quite well.”','In fact',['Similarly','For example','As a result']),
    q('Which sentence is the clearest and most concise?','The meeting was postponed until Friday.',['The meeting was postponed and delayed until Friday.','Until Friday, the meeting, it was postponed.','The meeting was postponed until Friday at a later time.'],'Postponed already means delayed.'),
    qf('Which sentence does NOT belong in this paragraph?<br><br>(1) Honeybees communicate through a movement called the waggle dance. (2) The dance tells other bees the direction and distance of food. (3) Honey never spoils if it is stored properly. (4) Scientists learned to read the dance by watching bees closely.',['Sentence 1','Sentence 2','Sentence 3','Sentence 4'],'C'),
    q('Which is the best topic sentence for a paragraph about the benefits of school gardens?','School gardens give students hands-on lessons in science and nutrition.',['Some schools have large playgrounds.','Tomatoes need plenty of sunlight.','My uncle has a garden in his backyard.']),
    q('Choose the clearest revision: “In my opinion, I think we should start earlier.”','I think we should start earlier.',['In my opinion, I think we should start earlier in time.','I think, in my opinion, that we should start earlier.','In my opinion I think we should start earlier.'],'“In my opinion” and “I think” say the same thing.'),
    q('Which sentence is written correctly?','Because the road was icy, the bus arrived late.',['Because the road was icy. The bus arrived late.','The road was icy the bus arrived late.','The road was icy, the bus arrived late.']),
    q('Choose the best transition: “The new phone has a longer battery life. _____, it costs fifty dollars less than the old model.”','In addition',['Instead','On the other hand','For instance']),
    q('Which sentence would best follow this one? “For years, residents complained that the old library was too small.”','Finally, the town voted to build a larger one.',['The library opens at nine.','Many people enjoy mystery novels.','Libraries first appeared in ancient times.']),
    q('Which of these is a complete sentence?','When the bell rang, we hurried outside.',['When the bell rang.','Hurrying outside after the bell.','Because the bell rang loudly.']),
  ];

  const test={id:'full-sim-2hr',title:'Full Simulation — 2 Hours',
    desc:'Real HSPT order and real pace per question, at about 85% of full length. 5-minute break after Reading. Do it in one sitting with pencil and scratch paper, and no calculator.',
    breakAfter:2,breakSeconds:300,
    sections:[
      {name:'Verbal Skills',seconds:800,items:verbal},
      {name:'Quantitative Skills',seconds:1520,items:quant},
      {name:'Reading',seconds:1260,items:reading},
      {name:'Mathematics',seconds:2280,items:math},
      {name:'Language',seconds:1260,items:language},
    ]};
  // Explanations for the review page. Added after the items are built, so the order and keys never change.
  const WHY={
    '0-21':'An author writes a novel; a composer writes a symphony.','0-23':'A famine is a severe lack of food; a drought is a severe lack of water.','0-24':'Bark is the outer covering of a tree; peel is the outer covering of an orange.','0-25':'Timid and bold are opposites; humble and arrogant are opposites.','0-26':'A carpenter’s tool is a hammer; a surgeon’s tool is a scalpel.','0-27':'A puppy is a young dog; a gosling is a young goose.','0-28':'A shout is a much stronger whisper; a downpour is a much stronger drizzle.','0-29':'A glacier is made of ice; a dune is made of sand.','0-31':'A cartographer draws maps; an architect draws blueprints.','0-32':'You write with a pen; you cut with a knife.',
    '0-33':'Maria > Jon > Lee, so Maria > Lee.','0-35':'X > Y > Z, so Z sells fewer books than X, not more.','0-37':'The order is A, then B, then C, so C left after A.','0-38':'No fish in the pond are orange, so the spotted ones are not orange either.','0-39':'Ken and Tom both beat Ray, but nothing compares Ken with Tom.','0-40':'R > P > Q, so Q weighs less than R.','0-41':'Glorps are blue, and nothing blue is a flink, so no glorp can be a flink.',
    '0-43':'Ecstatic, elated, and jubilant mean very happy; morose means gloomy.','0-46':'Skeptical, doubtful, and dubious mean not believing; gullible means believing too easily.',
    '1-1':'Add 5 each time.','1-2':'Double each time.','1-3':'Divide by 3 each time.','1-5':'Square numbers: 1², 2², 3², 4², 5², so next is 6² = 36.','1-10':'Each term doubles: 6, 12, 24.','1-11':'Letters skip one (A, C, E, G, I); numbers go up by 3.','1-14':'Double each time.',
    '1-17':'¼ of 48 = 12; 12 + 7 = 19.','1-18':'⅗ of 200 = 120; 40% of 120 = 48.','1-19':'10 − 3 = 7; 7 × 6 = 42.','1-20':'6 × 9 = 54; 54 − 5 = 49.','1-22':'24 ÷ 3 × 8 = 64. Check: ⅜ of 64 = 24.','1-23':'17 + 22 = 39; 39 ÷ 3 = 13.','1-24':'6² = 36 and 3³ = 27; 36 − 27 = 9.','1-25':'Work backward: 49 − 5 = 44; 44 ÷ 4 = 11.','1-27':'3 × 15 = 45; 45 − 12 = 33.','1-28':'22 + 10 = 32; 32 ÷ 2 = 16.','1-29':'¾ of 96 = 72; ⅔ of 72 = 48.','1-30':'Average = 60 ÷ 3 = 20; 20 + 9 = 29.','1-31':'Work backward: 7 × 4 = 28; 28 − 6 = 22.','1-32':'25% of 64 = 16; 64 + 16 = 80.','1-36':'All three are 9.','1-39':'All three are 10.',
    '2-1':'Most of the passage explains how tardigrades survive harsh conditions.','2-2':'Paragraph 2: it curls into “a shriveled state called a tun.”','2-3':'Their walk is slow and clumsy, which is how they got the name “water bears.”','2-4':'Cold, radiation, and space are all listed. Predators are never mentioned.','2-5':'Surviving a trip into space proves how tough tuns are.','2-6':'The proteins form a gel “holding delicate structures in place.”','2-8':'The author calls them remarkable but also says they are “not indestructible.”','2-9':'Paragraph 3 mentions preserving vaccines and medicines without refrigeration.',
    '2-10':'The passage covers the flood and the safety rules it led to.','2-11':'“As evening came and the air cooled, the molasses grew even thicker.”','2-12':'They painted it brown “so the leaks would be less noticeable.”','2-13':'It was built fast and “never properly tested.”','2-14':'Leaks so bad that families collected the drips were an obvious warning.','2-15':'“Absurd” means ridiculous. A syrup flood sounds unlikely, even though it was deadly.','2-16':'Last paragraph: plans had to be checked and signed by qualified engineers.','2-17':'Paragraphs 1–2 tell the event, paragraph 3 the causes, and paragraph 4 the effects.',
    '2-18':'Stones in a creek are worn smooth by repetition, like a speech practiced many times.','2-19':'A locked room holds things you can’t get to. The speech was in her memory, but she couldn’t reach it.','2-20':'He “didn’t seem alarmed” and tells her the audience wants her to do well.','2-21':'He means: don’t worry about the whole speech yet, just start walking.','2-22':'It was “such a strange thing to say.”','2-23':'Her brother came to cheer for her, which fits Mr. Okafor’s point that the audience is on her side.','2-24':'Once she walked out, the words came back.','2-25':'The line “arrived on its own” once she showed up and started.',
    '2-26':'The passage follows Braille from losing his sight to his code being accepted.','2-27':'The books were “heavy, expensive, and slow to read.”','2-28':'Barbier’s system was hard to use because the cells were tall and stood for sounds.','2-29':'Braille kept the raised dots and simplified the rest.','2-30':'“So that a reader could recognize each letter at a touch.”','2-32':'“Surprisingly” signals something unexpected: a great invention was not adopted right away.','2-33':'They preferred raised letters “that they could read themselves.”','2-34':'He was blind by age five, before he went to the school at ten.',
    '3-1':'−8 + 15 = 7. Subtracting −6 means adding 6, so 7 + 6 = 13.','3-2':'Use 12ths: 9/12 + 10/12 = 19/12 = 1 7/12.','3-3':'0.25 is ¼, and ¼ of 0.4 is 0.1.','3-5':'36 = 12 × 3 and 60 = 12 × 5.','3-6':'Multiples of 12 are 12, 24, …; 24 is the first one that 8 also divides.','3-8':'4x = 28, so x = 7.','3-9':'3x + 6 = 2x + 11, so x = 5.','3-11':'5 cups of sugar is 2.5 × 2, so flour is 2.5 × 3 = 7.5 cups.','3-12':'Total needed: 85 × 4 = 340. 340 − (80 + 90 + 82) = 88.','3-13':'½ × 12 × 7 = 42.','3-14':'Width = (46 − 30) ÷ 2 = 8, so area = 15 × 8 = 120. Two steps.','3-16':'5 × 4 × 3 = 60.','3-17':'9-12-15 is 3 times the 3-4-5 triangle.','3-18':'180 − 47 − 68 = 65.','3-19':'Supplementary angles add to 180°: 180 − 35 = 145.','3-20':'0.375 = 375/1000 = 3/8.','3-21':'10⁻³ moves the decimal 3 places left: 0.0072.','3-22':'32 − 25 = 7.','3-23':'12 + 9 = 21.','3-25':'150 ÷ 2.5 = 60 miles per hour; 60 × 4 = 240.','3-27':'4 + 5 = 9 parts, and 36 ÷ 9 = 4 students per part, so girls = 5 × 4 = 20.','3-30':'7 appears three times, more than any other number.','3-31':'6 blue out of 15 marbles = 6/15 = 2/5.','3-32':'½ × ½ = ¼.','3-33':'x/3 = 6, so x = 18.','3-34':'2x > 14, so x > 7.','3-35':'2(−4) − 3 = −8 − 3 = −11.','3-36':'Rise ÷ run = (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3.','3-37':'x² − 2x + 3x − 6 = x² + x − 6.','3-38':'3 × 60 = 180, plus ¾ × 60 = 45, so 225.','3-40':'3.4 × 25 = 85.','3-41':'One at a time: 8 × $1.35 = $10.80. In packs: 2 × $4.80 = $9.60. Saved: $1.20.','3-42':'40 × $15 = $600. Overtime is $22.50 × 6 = $135. Total: $735.','3-43':'10% of 250 is 25 and 8% is 20, so 18% is 45.','3-46':'3.14 × 3² × 10 = 3.14 × 90 = 282.6.','3-47':'$8.75 ÷ 5 = $1.75 each; × 8 = $14.00.','3-51':'The side is 8 (8 × 8 = 64), so the perimeter is 4 × 8 = 32.','3-52':'3 − (−2) = 5, and 5² = 25.','3-53':'24 minutes × 2.5 = 60 minutes, so 18 × 2.5 = 45 pages.','3-54':'9:45 to 1:45 is 4 hours, and 1:45 to 2:20 is 35 minutes.',
    '4-4':'All three are correct: “box … is,” “Everyone … knows,” “There are … reasons.”','4-6':'The comma goes before “and,” not after it: “apples, oranges, and pears.”','4-20':'“Me … built” is wrong. Use “Carlos and I built.” Cover up “Carlos and” to check.','4-22':'Days of the week are capitalized: Saturday.','4-29':'All correct: “nor the coach was” agrees with “coach,” “Everybody has,” and “The pair … is.”','4-34':'occurrence, believe, and government are all spelled correctly.','4-38':'neighbor’s, noticed, misspelled, exceptionally, and humorous are all correct.',
    '4-41':'Studying led to feeling confident (cause and effect), so use “therefore.”','4-42':'The second sentence corrects a belief, so “In fact” introduces the truth.','4-44':'The paragraph is about the waggle dance; sentence 3 is about honey.','4-45':'It states the main idea (benefits) that the rest of the paragraph will support.','4-47':'The others are a fragment, a run-on, and a comma splice.','4-48':'Both sentences are advantages of the phone, so add with “In addition.”','4-49':'It continues the story of the too-small library.','4-50':'The others are fragments: none has a complete main idea.'};
  test.sections.forEach((s,si)=>s.items.forEach((x,i)=>{
    if(x[3])return;const ans=x[1]['ABCD'.indexOf(x[2])];let m;
    if(WHY[`${si}-${i+1}`])x[3]=WHY[`${si}-${i+1}`];
    else if(m=x[0].match(/the same as <b>(.+?)<\/b>/))x[3]=`“${m[1]}” means “${ans}.”`;
    else if(m=x[0].match(/the opposite of <b>(.+?)<\/b>/))x[3]=`The opposite of “${m[1]}” is “${ans}.”`;
    else if(m=x[0].match(/<u>(.+?)<\/u>/))x[3]=`“${m[1]}” means “${ans}.”`;
  }));
  T.unshift(test);

  // Reading passages per question (the base app supports one passage per section).
  const baseShow=showQuestion;
  showQuestion=function(){baseShow();const x=item();if(x&&x[4]&&!section().passage){const st=document.querySelector('#practice .stem');if(st)st.insertAdjacentHTML('beforebegin',`<div class="passage" style="max-height:340px;overflow:auto">${x[4]}</div>`)}};

  // Optional mid-test break (test.breakAfter = index of the section after which to pause).
  const baseAdvance=window.advance;
  window.advance=function(){
    if(!run||run.test.breakAfter!==run.si||run.breakTaken)return baseAdvance();
    run.breakTaken=true;clearInterval(tick);let left=run.test.breakSeconds||300;
    const draw=()=>{$('#practice').innerHTML=`<div class="card"><h1>Break</h1><p>Stand up, stretch, and drink some water. The real test usually has a short break around here.</p><p class="timer">${format(left)}</p><p class="small">Next: ${run.test.sections[run.si+1].name} (${run.test.sections[run.si+1].items.length} questions, ${format(run.test.sections[run.si+1].seconds)}).</p><button class="primary" onclick="endBreak()">Start next section</button></div>`};
    window.endBreak=()=>{clearInterval(tick);baseAdvance()};
    draw();tick=setInterval(()=>{if(--left<=0)window.endBreak();else draw()},1000);
  };

  if(!run)practiceHome();
})();
