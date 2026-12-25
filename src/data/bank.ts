export type Mcq = {
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
};

export type WatItem = { w: string; hint: string };
export type SrtItem = { s: string; teach: string };
export type TatItem = { title: string; scene: string; teach: string };
export type PromptItem = { title: string; prompt: string; teach: string };

export const VERBAL: Mcq[] = [
  { q: "2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "38"], answer: 1, why: "Farq 4, 6, 8, 10, 12 hai. 30 + 12 = 42." },
  { q: "3, 9, 27, 81, ?", options: ["162", "243", "324", "108"], answer: 1, why: "Har number ×3. 81 × 3 = 243." },
  { q: "1, 4, 9, 16, 25, ?", options: ["30", "36", "49", "35"], answer: 1, why: "Ye 1², 2², 3², 4², 5² hain. Agla 6² = 36." },
  { q: "8, 11, 16, 23, 32, ?", options: ["43", "41", "45", "39"], answer: 0, why: "Farq 3, 5, 7, 9, 11. 32 + 11 = 43." },
  { q: "2, 3, 5, 8, 13, ?", options: ["18", "20", "21", "24"], answer: 2, why: "Har number pichle do ka sum hai. 8 + 13 = 21." },
  { q: "4, 9, 19, 39, 79, ?", options: ["119", "159", "139", "99"], answer: 1, why: "×2 phir +1. 79 × 2 + 1 = 159." },
  { q: "100, 96, 88, 76, 60, ?", options: ["40", "44", "48", "36"], answer: 0, why: "Farq −4, −8, −12, −16, −20. 60 − 20 = 40." },
  { q: "7, 14, 28, 56, ?", options: ["84", "112", "108", "96"], answer: 1, why: "Har dafa ×2. 56 × 2 = 112." },
  { q: "Book : Read :: Pen : ?", options: ["Ink", "Write", "Paper", "Draw only"], answer: 1, why: "Kitaab parhne ke liye hoti hai, qalam likhne ke liye." },
  { q: "Doctor : Hospital :: Teacher : ?", options: ["Student", "School", "Book", "Exam"], answer: 1, why: "Doctor ka kaam ki jagah hospital, teacher ki school." },
  { q: "Fish : Water :: Bird : ?", options: ["Nest", "Air", "Tree", "Sky colour"], answer: 1, why: "Machhli pani mein rehti hai, parinda hawa mein." },
  { q: "Army : Soldier :: Navy : ?", options: ["Pilot", "Sailor", "Cadet", "Major"], answer: 1, why: "Army ki basic rank-role soldier, navy ki sailor." },
  { q: "Brave : Coward :: Honest : ?", options: ["Truth", "Liar", "Kind", "Bold"], answer: 1, why: "Ye antonym pair hai. Honest ka ulta liar." },
  { q: "Seed : Tree :: Egg : ?", options: ["Nest", "Bird", "Shell", "Farm"], answer: 1, why: "Beej se darakht, ande se parinda." },
  { q: "Clock : Time :: Thermometer : ?", options: ["Heat", "Temperature", "Weather", "Mercury"], answer: 1, why: "Clock waqt maapta hai, thermometer temperature." },
  { q: "Agar ARMY ka code BSNZ hai (har harf +1), to NAVY ka code?", options: ["OBWZ", "MZUX", "OBXY", "NAWY"], answer: 0, why: "N→O, A→B, V→W, Y→Z." },
  { q: "KOHAT ko ulta likha jaye to?", options: ["TAHOK", "TAKOH", "HATOK", "TOKAH"], answer: 0, why: "K-O-H-A-T ulta T-A-H-O-K." },
  { q: "Agar A=1, B=2, C=3 ... to PAK ki number line?", options: ["16-1-11", "15-1-11", "16-2-11", "17-1-10"], answer: 0, why: "P 16th letter, A 1, K 11." },
  { q: "In mein se kaun prime nahi?", options: ["3", "5", "9", "11"], answer: 2, why: "9 = 3×3, is liye prime nahi." },
  { q: "Odd one out: Lahore, Karachi, Quetta, Indus", options: ["Lahore", "Karachi", "Quetta", "Indus"], answer: 3, why: "Pehle teen shehr hain, Indus darya hai." },
  { q: "Odd one out: Courage, Integrity, Stamina, Notebook", options: ["Courage", "Integrity", "Stamina", "Notebook"], answer: 3, why: "Pehle teen qualities hain. Notebook ek stationery item hai." },
  { q: "Aap North ki taraf hain. Right, phir Right, phir Left. Ab kis taraf?", options: ["North", "East", "South", "West"], answer: 1, why: "N → right = E → right = S → left = E." },
  { q: "3 km North, phir 4 km East. Start se seedhi doori?", options: ["7 km", "5 km", "12 km", "1 km"], answer: 1, why: "3-4-5 right triangle. √(9+16) = 5." },
  { q: "Sara kehti hai: 'Ye mere mother ke only brother ka beta hai.' Rishte?", options: ["Brother", "Uncle", "Cousin", "Father"], answer: 2, why: "Mother ka bhai mamu hai. Mamu ka beta cousin." },
  { q: "INTEGRITY ka sab se qareeb matlab?", options: ["Speed", "Honesty", "Rank", "Luck"], answer: 1, why: "Integrity ka matlab imandari aur usoolon par qayam hai." },
  { q: "Courage ka antonym?", options: ["Valor", "Cowardice", "Calm", "Duty"], answer: 1, why: "Courage ki ulti quality cowardice hai." },
  { q: "Agar 6 log 6 din mein 6 deewar banayein, to 12 log 12 deewar kitne din mein?", options: ["6", "12", "24", "3"], answer: 0, why: "1 aadmi 1 deewar 6 din mein. 12 log 12 deewar bhi 6 din." },
  { q: "Kaun sa jumla logical hai? 'Har officer leader hota hai. Ali officer hai.'", options: ["Ali leader hai", "Ali general hai", "Koi leader officer nahi", "Ali jawan hai"], answer: 0, why: "All A are B, X is A, is liye X is B." },
  { q: "16, 8, 8, 12, 24, ?", options: ["48", "60", "36", "72"], answer: 1, why: "×0.5, ×1, ×1.5, ×2, ×2.5. 24 × 2.5 = 60." },
  { q: "AZ, BY, CX, ?", options: ["DW", "DV", "EW", "DU"], answer: 0, why: "Pehla harf aage, doosra peeche. D aur W." },
  { q: "Kitne minute hain 2.5 ghante mein?", options: ["120", "150", "180", "90"], answer: 1, why: "2 × 60 = 120, aadha ghanta 30, total 150." },
  { q: "Agar 'some cadets are runners' sach hai, to zaroor kya sach hai?", options: ["Sab runners cadets hain", "Kuch runners cadets ho sakte hain", "Koi cadet runner nahi", "Har cadet runner hai"], answer: 1, why: "Some A are B se sirf overlap nikalta hai, ulta universal nahi." },
];

export const NONVERBAL: Mcq[] = [
  { q: "Ghadi 3:00 dikha rahi hai. Poora dial 90° clockwise ghumaya jaye (waqt aage na badhe). Hour hand ab kis taraf?", options: ["Up", "Right", "Down", "Left"], answer: 2, why: "3 baje hour hand right ko hoti hai. 90° clockwise use down le jati hai." },
  { q: "Shape series: triangle, square, pentagon, hexagon, agla?", options: ["Circle", "Heptagon (7 sides)", "Octagon", "Rectangle"], answer: 1, why: "Sides 3, 4, 5, 6, agla 7." },
  { q: "Paper ko do dafa half fold karke kone par ek hole. Kholne par holes?", options: ["1", "2", "4", "8"], answer: 2, why: "Do folds chaar layers banati hain. Ek punch chaar holes." },
  { q: "Aadmi aap ki taraf dekh kar apna RIGHT haath uthata hai. Aap ko woh haath kis taraf nazar aata hai?", options: ["Aap ke right", "Aap ke left", "Seedha upar", "Dono taraf same"], answer: 1, why: "Saamne wale ki right, aap ki left hoti hai." },
  { q: "3×3×3 cube poori tarah paint, phir 27 chhote cubes. Kitne cubes ki exactly 3 faces paint hongi?", options: ["6", "8", "12", "1"], answer: 1, why: "Sirf 8 corners ki teen surfaces bahar hoti hain." },
  { q: "Aine mein 3:00 ki ghadi kis waqt jaisi dikhti hai?", options: ["3:00", "9:00", "12:00", "6:00"], answer: 1, why: "Left-right ulta. 3 baje ki mirror 9 baje hoti hai." },
  { q: "Square ko 45° ghumao to woh nazar aata hai?", options: ["Circle", "Diamond / rhombus view", "Line", "Triangle"], answer: 1, why: "Square 45° par corner-up diamond lagta hai." },
  { q: "Arrow series: up, right, down, left, agla?", options: ["Right", "Up", "Down", "Left"], answer: 1, why: "Har step 90° clockwise. Left ke baad up." },
  { q: "Odd one out: circle, ellipse, oval, triangle", options: ["Circle", "Ellipse", "Oval", "Triangle"], answer: 3, why: "Pehle teen curved hain. Triangle seedhi sides ka hai." },
  { q: "Pakistan northern hemisphere mein hai. Dopahar ko dhoop south se aati hai, to shadow kis taraf?", options: ["South", "North", "East", "West"], answer: 1, why: "Northern hemisphere mein noon shadow north ki taraf girta hai." },
  { q: "Grid par start se: right, right, up. In mein se kaun alag khatam hota hai?", options: ["Up, right, right", "Right, up, right", "Right, right, down", "Right, right, up"], answer: 2, why: "Pehle teen same cell par khatam. Down wala neeche reh jata hai." },
  { q: "Wheel : Rotate :: Door : ?", options: ["Lock", "Swing", "Paint", "Key"], answer: 1, why: "Wheel ghoomti hai, door hinge par swing karti hai." },
  { q: "Ek line ke 4 points A B C D barabar doori par. B se D kitni AB doori hai?", options: ["1", "2", "3", "4"], answer: 1, why: "B se C ek, C se D doosri. Total 2." },
  { q: "Cube ko aise rakha ke aap ko front, top, right dikhe. Kitni faces chhupi hain?", options: ["1", "2", "3", "4"], answer: 2, why: "Cube ki 6 faces. Teen dikhti, teen (back, bottom, left) chhupi." },
  { q: "Pattern: black, white, black, black, white, white, black, black, black, ?", options: ["Black", "White", "Black phir white", "Do white"], answer: 1, why: "Groups: 1 black, 1 white, 2 black, 2 white, 3 black, agla 3 white ka pehla white." },
  { q: "Agar ek shape ko mirror left-right karein aur phir dobara mirror karein, result?", options: ["Ulta hi rahe", "Original jaisa", "90° ghoom jaye", "Gayab"], answer: 1, why: "Do dafa mirror original wapas laata hai." },
];

export const GK: Mcq[] = [
  { q: "Pakistan kab azad hua?", options: ["14 August 1947", "23 March 1940", "15 August 1947", "3 June 1947"], answer: 0, why: "Independence 14 August 1947. 15 August India ki date hai." },
  { q: "Pakistan Resolution kab aur kahan?", options: ["1930 Allahabad", "23 March 1940 Lahore", "1947 Karachi", "1906 Dhaka"], answer: 1, why: "Lahore Resolution 23 March 1940." },
  { q: "All India Muslim League kahan bani?", options: ["Lahore", "Dhaka", "Delhi", "Lucknow"], answer: 1, why: "1906 mein Dhaka." },
  { q: "Quaid-e-Azam ki paidaish?", options: ["25 December 1876, Karachi", "9 November 1877, Sialkot", "14 August 1876, Lahore", "11 September 1893"], answer: 0, why: "Muhammad Ali Jinnah 25 Dec 1876 Karachi. Iqbal Sialkot 1877." },
  { q: "Qaumi tarana kis ne likha?", options: ["Allama Iqbal", "Hafeez Jalandhari", "Faiz Ahmed Faiz", "Josh Malihabadi"], answer: 1, why: "Tarana Hafeez Jalandhari ka hai. Iqbal ko poet of the East kaha jata hai." },
  { q: "Pakistan ke provinces kitne hain?", options: ["3", "4", "5", "6"], answer: 1, why: "Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan. GB aur AJK alag status." },
  { q: "Dunya ki doosri sab se unchi choti, jo Pakistan mein hai?", options: ["Nanga Parbat", "K2", "Rakaposhi", "Tirich Mir"], answer: 1, why: "K2 (8611 m) Mount Everest ke baad doosri hai." },
  { q: "Pakistan ka national animal?", options: ["Markhor", "Snow leopard", "Ibex", "Uriel"], answer: 0, why: "Markhor national animal hai." },
  { q: "Sab se uncha military award?", options: ["Sitara-e-Jurat", "Nishan-e-Haider", "Tamgha-e-Basalat", "Hilal-e-Jurat"], answer: 1, why: "Nishan-e-Haider sab se uncha gallantry award hai." },
  { q: "Pakistan ne nuclear tests kab kiye?", options: ["28 May 1998", "11 May 1998", "14 August 1998", "6 September 1965"], answer: 0, why: "Chagai tests 28 May 1998. Youm-e-Takbeer." },
  { q: "CPEC kis mulk ke saath hai?", options: ["USA", "China", "Turkey", "Saudi Arabia"], answer: 1, why: "China-Pakistan Economic Corridor." },
  { q: "National flower?", options: ["Rose", "Jasmine", "Tulip", "Sunflower"], answer: 1, why: "Jasmine (chambeli)." },
  { q: "Pehla Governor-General?", options: ["Liaquat Ali Khan", "Quaid-e-Azam", "Khawaja Nazimuddin", "Iskander Mirza"], answer: 1, why: "Quaid-e-Azam pehle Governor-General." },
  { q: "Pakistan OIC ka founding rukh kis se judda hai?", options: ["1969 Rabat", "1947 Karachi", "1971 Dhaka", "1956"], answer: 0, why: "OIC ki buniyad 1969 Rabat summit se juri hai. Pakistan founding members mein hai." },
  { q: "Indus kis samundar mein girta hai?", options: ["Bay of Bengal", "Arabian Sea", "Caspian", "Red Sea"], answer: 1, why: "Indus Arabian Sea mein girta hai." },
  { q: "Islam ke arkan kitne hain?", options: ["4", "5", "6", "7"], answer: 1, why: "Shahada, namaz, zakat, roza, hajj." },
  { q: "Quran ki suratein?", options: ["114", "30", "86", "120"], answer: 0, why: "114 surahs, 30 paray." },
  { q: "Pehli wahi kis surah se shuru hui?", options: ["Al-Fatiha", "Al-Alaq", "Al-Baqarah", "Al-Ikhlas"], answer: 1, why: "Iqra / Al-Alaq ki pehli ayaat." },
  { q: "Pehle Khalifa?", options: ["Hazrat Umar", "Hazrat Abu Bakr", "Hazrat Usman", "Hazrat Ali"], answer: 1, why: "Hazrat Abu Bakr Siddique (RA)." },
  { q: "Hijrah kis shehr ki taraf thi?", options: ["Makkah se Taif", "Makkah se Madinah", "Madinah se Makkah", "Sham"], answer: 1, why: "Nabi ﷺ Makkah se Madinah hijrat farma kar gaye." },
  { q: "Zakat kis par farz hoti hai?", options: ["Har bachay par", "Nisab ka malik sahib-e-istitaat musalman", "Sirf hajj par", "Sirf ramzan mein"], answer: 1, why: "Jis ke pas nisab ho aur sharait poori hon." },
  { q: "UN headquarters?", options: ["Geneva", "New York", "Paris", "The Hague"], answer: 1, why: "UN HQ New York. Kai agencies Geneva mein hain." },
  { q: "Continents kitne maane jate hain aksar?", options: ["5", "6", "7", "8"], answer: 2, why: "Saat: Asia, Africa, North America, South America, Antarctica, Europe, Australia." },
  { q: "Light ki speed lagbhag?", options: ["300 km/s", "3,000 km/s", "300,000 km/s", "30 km/s"], answer: 2, why: "Qareeb 3 × 10^8 m/s ya 300,000 km/s." },
  { q: "Paani kitne °C par ubalta hai sea level par?", options: ["90", "100", "110", "80"], answer: 1, why: "100°C at 1 atmosphere." },
  { q: "Insan ke body mein sab se bari haddi?", options: ["Skull", "Femur", "Spine", "Humerus"], answer: 1, why: "Femur, ran ki haddi." },
  { q: "Photosynthesis mein pauda kya leta hai?", options: ["Oxygen sirf", "Carbon dioxide aur light", "Nitrogen sirf", "Helium"], answer: 1, why: "CO2 + paani + roshni se glucose aur oxygen." },
  { q: "World War II kab khatam hui?", options: ["1918", "1939", "1945", "1947"], answer: 2, why: "1945. 1939 shuruat thi." },
  { q: "SAARC ka full form mein 'A' kya hai?", options: ["Asian", "Association", "Alliance", "Army"], answer: 1, why: "South Asian Association for Regional Cooperation." },
  { q: "Pakistan ka national game?", options: ["Cricket", "Hockey", "Squash", "Polo"], answer: 1, why: "Field hockey national game hai, cricket popular hone ke bawajood." },
  { q: "Quaid ka mausoleum kis shehr mein hai?", options: ["Lahore", "Islamabad", "Karachi", "Ziarat"], answer: 2, why: "Mazar-e-Quaid Karachi. Ziarat residency alag hai." },
  { q: "Islamic year kis waqeay se shuru hota hai?", options: ["Fath-e-Makkah", "Hijrah", "Badr", "Hunain"], answer: 1, why: "Hijri calendar hijrah se count hota hai." },
];

export const ENGLISH: Mcq[] = [
  { q: "He ___ to the academy every morning.", options: ["go", "goes", "going", "gone"], answer: 1, why: "He singular hai, present simple: goes." },
  { q: "Neither of the two cadets ___ late.", options: ["are", "were", "is", "be"], answer: 2, why: "Neither singular leta hai: is." },
  { q: "The news ___ encouraging.", options: ["are", "were", "is", "have"], answer: 2, why: "News uncountable / singular: is." },
  { q: "She is good ___ planning.", options: ["in", "on", "at", "by"], answer: 2, why: "good at + skill." },
  { q: "Choose the correct sentence.", options: ["He don't know the route.", "He doesn't knows the route.", "He doesn't know the route.", "He not know the route."], answer: 2, why: "doesn't + base verb." },
  { q: "Synonym of 'precise':", options: ["vague", "exact", "late", "loud"], answer: 1, why: "Precise = exact." },
  { q: "Antonym of 'scarce':", options: ["rare", "plentiful", "small", "hidden"], answer: 1, why: "Scarce ka ulta plentiful." },
  { q: "If I ___ the call letter, I will report on time.", options: ["receive", "received", "had received", "receives"], answer: 0, why: "First conditional: if + present, will + verb." },
  { q: "The officer, along with his men, ___ present.", options: ["were", "are", "was", "have"], answer: 2, why: "Subject officer singular hai. Along with extra nahi badalta." },
  { q: "Choose the best word: a person who leads a group in the field.", options: ["spectator", "commander", "audience", "passenger"], answer: 1, why: "Commander / leader field group ko lead karta hai." },
  { q: "Punctuation: which is correct?", options: ["Its a clear day.", "It's a clear day.", "Its' a clear day.", "It s a clear day."], answer: 1, why: "It's = it is." },
  { q: "'Brief' ka sab se qareeb matlab yahan:", options: ["very long", "short", "angry", "secret"], answer: 1, why: "Brief matlab short / mukhtasar." },
];

export const MATHS: Mcq[] = [
  { q: "200 ka 15%?", options: ["20", "30", "35", "15"], answer: 1, why: "0.15 × 200 = 30." },
  { q: "Ratio 2:3, total 100. Bara hissa?", options: ["40", "50", "60", "70"], answer: 2, why: "5 parts, ek part 20. 3 parts = 60." },
  { q: "60 km/h se 2 ghante. Door?", options: ["30 km", "90 km", "120 km", "160 km"], answer: 2, why: "Distance = speed × time = 120 km." },
  { q: "8 aadmi kaam 6 din mein karte hain. 12 aadmi kitne din?", options: ["4", "8", "9", "3"], answer: 0, why: "48 man-days. 48 / 12 = 4 din." },
  { q: "Rs 1000 par 10% simple interest, 2 saal. Interest?", options: ["100", "200", "210", "20"], answer: 1, why: "1000 × 0.10 × 2 = 200." },
  { q: "Ek rectangle 12 × 5. Area?", options: ["17", "34", "60", "24"], answer: 2, why: "12 × 5 = 60." },
  { q: "Average of 10, 20, 30?", options: ["15", "20", "25", "30"], answer: 1, why: "60 / 3 = 20." },
  { q: "0.25 ko fraction?", options: ["1/2", "1/4", "1/5", "2/5"], answer: 1, why: "0.25 = 1/4." },
  { q: "Agar x/4 = 7, x?", options: ["11", "21", "28", "3"], answer: 2, why: "x = 28." },
  { q: "Ek train 150 m platform 30 second mein cross karti hai, speed?", options: ["5 m/s", "15 m/s", "18 m/s", "30 m/s"], answer: 0, why: "Sirf platform length di ho to 150/30 = 5 m/s. (Train length alag na ho to yahi.)" },
  { q: "3² + 4² = ?", options: ["25", "49", "12", "7"], answer: 0, why: "9 + 16 = 25, jo 5² bhi hai." },
  { q: "Ek dozen ka 1/3?", options: ["3", "4", "6", "9"], answer: 1, why: "12 / 3 = 4." },
];

export const WAT: WatItem[] = [
  { w: "Duty", hint: "Write one clear sentence about a responsibility you understand." },
  { w: "Team", hint: "Mention cooperation or listening, using your own experience." },
  { w: "Leader", hint: "Describe a useful action rather than a slogan." },
  { w: "Time", hint: "Write how you organise a task or schedule." },
  { w: "Help", hint: "Give a practical, respectful example of helping someone." },
  { w: "Study", hint: "Connect the word to a real learning habit." },
  { w: "Water", hint: "Use a simple fact or everyday example." },
  { w: "Friend", hint: "Write about trust, respect or shared learning." },
  { w: "Pakistan", hint: "Use one specific, genuine idea rather than a speech." },
  { w: "Choice", hint: "Describe how you compare options before deciding." },
  { w: "Success", hint: "Connect progress with preparation and effort." },
  { w: "Truth", hint: "Use a clear example of honesty." },
  { w: "Mountain", hint: "Use a geography fact or a personal learning example." },
  { w: "Mistake", hint: "Explain how a mistake can lead to a better method." },
  { w: "Future", hint: "Write one realistic goal and a next step." },
  { w: "Respect", hint: "Show how you listen to different views." },
  { w: "Curiosity", hint: "Describe how a question leads you to learn." },
  { w: "Decision", hint: "Mention evidence, priorities or time." },
  { w: "Culture", hint: "Use a specific example of community or tradition." },
  { w: "Science", hint: "Write a factual sentence about discovery or learning." },
  { w: "Communication", hint: "Show how clear words help a group." },
  { w: "Responsibility", hint: "Write about completing a task reliably." },
  { w: "Practice", hint: "Connect repetition with learning and reflection." },
  { w: "Confidence", hint: "Use preparation as the basis for confidence." },
  { w: "Kindness", hint: "Write one practical and respectful action." },
];

export const SRT: SrtItem[] = [
  { s: "Your group has two assignments due on the same afternoon and not enough time for both at once.", teach: "Clarify the deadlines, divide the work fairly, agree on priorities and update the teacher if support is needed." },
  { s: "A classmate is being left out of a group discussion.", teach: "Invite their view, listen respectfully and bring the group back to the shared task." },
  { s: "You notice that a figure in your report may be incorrect shortly before submission.", teach: "Check the source, correct the figure and tell the team what changed." },
  { s: "Two teammates disagree about which topic to present.", teach: "Hear both reasons, compare the time and evidence, then agree on a clear decision." },
  { s: "You promised to help with a task but realise your schedule is full.", teach: "Inform the person early, explain honestly and agree on a realistic alternative." },
  { s: "A new student is unsure how to use the library catalogue.", teach: "Show the basic steps, let them try and point them to the librarian for further help." },
  { s: "You receive feedback that your presentation was difficult to follow.", teach: "Ask which part was unclear, organise the points and practise a shorter version." },
  { s: "A team member takes credit for work completed by several people.", teach: "Stay calm, describe each person's contribution factually and ask for fair acknowledgement." },
  { s: "You discover that you entered the wrong date in a form.", teach: "Correct it through the proper process and notify the person receiving the form." },
  { s: "A meeting is about to begin but the agenda has not been shared.", teach: "Suggest a short agenda, confirm the goal and keep the discussion organised." },
  { s: "Your study group has different levels of experience with the topic.", teach: "Start with the basics, invite questions and divide practice according to learning needs." },
  { s: "A friend asks you to confirm a statement that you know is inaccurate.", teach: "Do not repeat it as fact. Explain what you know and check a reliable source together." },
  { s: "You have to speak on a topic that is new to you.", teach: "Identify what is known, verify basic facts and clearly separate facts from uncertainty." },
  { s: "A teammate is quiet after receiving constructive feedback.", teach: "Give them time, ask if they want to discuss it and focus on one practical improvement." },
  { s: "Your group is behind schedule on a community clean-up plan.", teach: "Review what remains, divide manageable tasks and coordinate with the organiser." },
];

export const SCT: string[] = [
  "Mushkil waqt mein main…",
  "Mere walid mujhe…",
  "Jab main galti karta hoon…",
  "Group mein meri jagah…",
  "Mujhe sab se zyada sukoon tab milta hai…",
  "Fauj / force mein aane ki wajah…",
  "Agar log mujh se na sehmat hon…",
  "Meri kamzori ye hai ke…",
  "Main gussa hoon to…",
  "Dost mujhe…",
  "Waqt kam ho to main…",
  "Pakistan ke liye main…",
  "Haar ke baad main…",
  "Leader hone ka matlab mere liye…",
  "Jo kaam mujhe pasand nahi woh main…",
];

export const TAT: TatItem[] = [
  { title: "Class project", scene: "A small group is gathered around a table with books and notes. One student is explaining a chart while the others review the work.", teach: "Create a realistic story about planning, sharing tasks, checking information and presenting the result together." },
  { title: "Community library", scene: "A volunteer is arranging books while two younger students look at a notice board.", teach: "Show a practical initiative, respectful communication and a useful outcome for the learners." },
  { title: "Sports team meeting", scene: "A team is seated after practice. A coach is listening while one player points to a simple schedule.", teach: "Focus on listening, learning from feedback and agreeing on a fair next step." },
  { title: "Science exhibition", scene: "A display table holds a model and labelled cards. Three students are preparing to explain it to visitors.", teach: "Write about preparation, checking facts, sharing speaking roles and responding to questions." },
  { title: "Study timetable", scene: "A student has a calendar open beside notebooks and is discussing a weekly plan with a classmate.", teach: "Use a clear goal, realistic scheduling and regular review. Avoid an unrealistically perfect ending." },
  { title: "Local heritage", scene: "A group is looking at old photographs and a map during a school heritage project.", teach: "Show curiosity, checking sources, teamwork and respect for local history." },
];

export const INTERVIEW: PromptItem[] = [
  { title: "Apna taaruf", prompt: "Tell me about yourself.", teach: "Naam, shehr, taleem, ek zimmedari, ek khel, kyun ye force. 45–60 second. PIQ jaisa hi." },
  { title: "Kyun officer?", prompt: "Why do you want to join this service?", teach: "Ek sachchi wajah + ek example apni zindagi se. Filmi dialogue nahi: 'I want to die for Pakistan' board ko yaad nahi chahiye." },
  { title: "Kyun nahi doosri force?", prompt: "Why Army and not Navy or PAF? (ya ulta)", teach: "Doosri force ki tauheen nahi. Apni wajah: zindagi, skill, family exposure jo sach ho." },
  { title: "Kamzori", prompt: "What is your weakness?", teach: "Asli chhoti kamzori + ab aap us par kya kar rahe ho. 'I am too hardworking' jhoot hai." },
  { title: "Father", prompt: "What does your father do? How is your relationship?", teach: "PIQ ke mutabiq seedha jawab. Agar tense hai to mature, izzat ke sath." },
  { title: "Marks", prompt: "Your marks are average. Why should we take you?", teach: "Marks se inkar na karo. Jo sudhar aaya, leadership / sports / consistency dikhao. Bahaana nahi." },
  { title: "Current issue", prompt: "Name one problem of Pakistan and your practical idea.", teach: "Ek masla, do facts, ek chhota amal jo aap kar sako. PM banne ka plan nahi." },
  { title: "GTO din", prompt: "Tell us about a time you led a group.", teach: "STAR: situation, task, action, result. Aap akelay superhero na bano. Team ka zikr." },
  { title: "Nahi pata", prompt: "Who is the chief of a neighbouring country? (agar na pata ho)", teach: "Sir, I don't know. Andaza nahi. Phir khamoshi." },
  { title: "Dost", prompt: "Describe your best friend.", teach: "PIQ wala naam. Achai aur ek insani baat. Perfect insan mat banao." },
  { title: "Fail", prompt: "Describe a failure.", teach: "Asal galti, aap ne kya badla, ab kya alag hai. Rona nahi, na 'maine kabhi fail nahi kiya'." },
  { title: "Akhri sawal", prompt: "Do you want to ask or add anything?", teach: "Agar kuch na ho to: No sir, thank you. Naya speech shuru nahi." },
];

export const LECTURETTE: PromptItem[] = [
  { title: "Discipline", prompt: "3 minute: Discipline in a cadet's life.", teach: "Opening ek line. Phir teen points: waqt, zabaan, team. Band ek chhota result. Naara nahi." },
  { title: "Water", prompt: "3 minute: Water shortage in Pakistan.", teach: "Masla, ek wajah (waste / storage), ek amal (ghar aur gaon). Politics mein na phanso." },
  { title: "Social media", prompt: "3 minute: Social media — faida aur nuqsan.", teach: "Do faide, do nuqsan, aap ka rule. Lecture ko rant na banao." },
  { title: "Youth", prompt: "3 minute: Role of youth.", teach: "Skill, volunteer, vote/izzat se baat. 'Youth is the future' akela kafi nahi." },
  { title: "CPEC", prompt: "3 minute: CPEC in simple words.", teach: "Road/port/jobs ka simple khaka. Har number yaad na ho to 'main andaaza nahi doonga'." },
  { title: "Sports", prompt: "3 minute: Why sports matter for forces.", teach: "Fitness, team, haar se deal. Apni game ka ek sach." },
  { title: "Women", prompt: "3 minute: Education for girls in Pakistan.", teach: "Izzat se, bina tehzeb par hamla kiye. School, skill, aman." },
  { title: "Climate", prompt: "3 minute: Floods and what a citizen can do.", teach: "Wajah simple, relief, pehle se tayyari. Blame game chhota rakho." },
  { title: "Leadership", prompt: "3 minute: A leader I respect — and why.", teach: "Ek insaan, teen harkatein, aap ne kya seekha. Tareef ka poster nahi." },
  { title: "Time", prompt: "3 minute: Time management during exams.", teach: "Plan, neend, revision. Apna timetable ek misaal." },
];

export const GPE: PromptItem[] = [
  { title: "School event schedule", prompt: "Your class has one afternoon to organise a reading event, a science display and a welcome desk. There are eight volunteers and limited rooms. Prepare a fair schedule.", teach: "Clarify the three goals, allocate roles by interest, check room availability and add a short review point." },
  { title: "Community learning day", prompt: "A community centre can host two learning sessions, but three groups have requested the space. Create a plan that gives each group a fair opportunity.", teach: "Compare group sizes and timing, communicate constraints clearly and rotate access fairly." },
  { title: "Study group resources", prompt: "Ten learners share a small collection of reference books and have different exam dates. Plan how they can use the resources fairly.", teach: "List the deadlines, create a transparent booking schedule and share summaries without restricting access." },
  { title: "Campus information desk", prompt: "A school information day has several visitors, a short schedule and volunteers with different language skills. Organise the desk.", teach: "Set clear roles, make directions easy to understand and create a simple escalation path for unanswered questions." },
];

export const COMMAND: PromptItem[] = [
  { title: "Organise a study circle", prompt: "You are asked to coordinate a small study circle with different subjects and learning levels.", teach: "Set a shared goal, invite input, divide short tasks and review progress respectfully." },
  { title: "Prepare a class presentation", prompt: "Your group has one day to prepare a short presentation and the members have different strengths.", teach: "Agree on the main message, assign speaking/research/design roles and rehearse the hand-offs." },
  { title: "Resolve a schedule clash", prompt: "Two school activities need the same room at the same time. You are asked to coordinate a workable solution.", teach: "Check the constraints, ask each organiser what is essential and suggest a fair timetable." },
];

export const OBSTACLES: { n: string; t: string; coach: string }[] = [
  { n: "Supervised assessment activities", t: "Some selection centres may use structured group or individual activities.", coach: "Treat these as supervised assessments only. Do not recreate obstacle equipment or tasks independently; follow authorised staff instructions." },
];

export const OLQS: { name: string; means: string }[] = [
  { name: "Effective intelligence", means: "Naye masle par soch jo kaam kare, sirf yaad ki hui lines nahi." },
  { name: "Reasoning", means: "Wajah aur nateeja. Andaza aur jhoot alag cheezein hain." },
  { name: "Organising ability", means: "Log, waqt, samaan ko order dena." },
  { name: "Power of expression", means: "Saaf alfaaz, chhoti jumle, sunai de." },
  { name: "Social adaptability", means: "Naye group mein izzat se fit hona." },
  { name: "Cooperation", means: "Jeet ka credit baantna, kaam chheenna nahi." },
  { name: "Sense of responsibility", means: "Kaam mera hai, bahaana nahi." },
  { name: "Initiative", means: "Pehla theek qadam, bina show ke." },
  { name: "Self-confidence", means: "Seedha khara hona. Gustaakhi nahi." },
  { name: "Speed of decision", means: "Kaafi soch ke baad rukna nahi." },
  { name: "Ability to influence", means: "Log aap ki baat is liye manein ke woh clear hai." },
  { name: "Liveliness", means: "Thakaan mein bhi team ki energy." },
  { name: "Determination", means: "Plan badal sakte ho, maqsad nahi chhorte." },
  { name: "Courage", means: "Dar ke bawajood sahi kaam." },
  { name: "Stamina", means: "Jism aur zehan dono din bhar tikain." },
];

export const DAY_MAP: { day: string; title: string; body: string }[] = [
  { day: "01", title: "Understand the process", body: "Learn the broad assessment areas and read the current official candidate guidance. Activities can change by entry and centre." },
  { day: "02", title: "Reasoning and academics", body: "Practise verbal, non-verbal, English, mathematics and basic science with explanations." },
  { day: "03", title: "Reflection and communication", body: "Use original writing prompts, organise your real experiences and practise respectful discussion." },
  { day: "04", title: "General awareness", body: "Study Pakistan affairs, geography, countries and capitals, oceans, organisations and current-affairs verification." },
  { day: "05", title: "Review and interview practice", body: "Review your mistakes, build clear interview answers and prepare questions from your own learning." },
];

export const PHYSICAL_TARGETS: { k: string; target: string; note: string }[] = [
  { k: "Everyday movement", target: "Comfortable and age-appropriate", note: "Choose enjoyable activity that fits your day. This is not an ISSB target." },
  { k: "Rest and recovery", target: "Regular", note: "Sleep, breaks and recovery are part of healthy preparation." },
  { k: "Mobility", target: "Gentle", note: "Avoid pain, forced ranges or training to exhaustion. Ask a trusted adult or coach for guidance." },
];

export const WEEK_PLAN: { d: string; t: string }[] = [
  { d: "Mon", t: "Review one lesson and complete a short reasoning quiz. Enjoy an easy walk if it suits you." },
  { d: "Tue", t: "Study English or mathematics basics. Take breaks and note one question to revisit." },
  { d: "Wed", t: "Complete an original writing prompt and reflect on clarity, not personality scores." },
  { d: "Thu", t: "Study geography, Pakistan affairs or science. Verify facts using reliable sources." },
  { d: "Fri", t: "Review mistakes and revise your study plan. Leave time for rest." },
  { d: "Sat", t: "Try a mixed practice set and review every explanation." },
  { d: "Sun", t: "Rest, read for interest and choose one realistic learning goal for the next week." },
];

export const MISTAKES = [
  "Memorising scripted personal answers instead of reflecting on real experiences.",
  "Studying only one subject and ignoring the rest of the learning plan.",
  "Interrupting others instead of listening during group discussion.",
  "Using outdated current-affairs facts without checking publication dates.",
  "Treating an app practice score as an official selection result.",
  "Ignoring instructions in the current call letter.",
  "Sharing passwords, API keys or sensitive identity documents in public forms.",
  "Forgetting that rest and balanced routines support learning.",
];

export const KINDS = [
  "verbal",
  "nonverbal",
  "gk",
  "english",
  "maths",
  "wat",
  "tat",
  "srt",
  "sct",
  "interview",
  "lecturette",
  "gpe",
  "command",
  "mock",
] as const;

export type Kind = (typeof KINDS)[number];
