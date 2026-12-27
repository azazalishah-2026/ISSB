export type Mcq = {
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
  topic?: string;
  difficulty?: "foundation" | "intermediate" | "advanced";
  sources?: { label: string; url: string }[];
};
export type WatItem = { w: string; hint: string };
export type SrtItem = { s: string; teach: string };
export type TatItem = { title: string; scene: string; teach: string };
export type PromptItem = { title: string; prompt: string; teach: string };

export const VERBAL: Mcq[] = [
  { q: "2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "38"], answer: 1, why: "The differences are 4, 6, 8 and 10. The next difference is 12, so the answer is 42." , topic: "Number series", difficulty: "foundation" },
  { q: "3, 9, 27, 81, ?", options: ["162", "243", "324", "108"], answer: 1, why: "Each term is multiplied by 3. 81 × 3 = 243." , topic: "Number series", difficulty: "foundation" },
  { q: "1, 4, 9, 16, 25, ?", options: ["30", "36", "49", "35"], answer: 1, why: "These are square numbers: 1², 2², 3², 4² and 5². The next is 6² = 36." , topic: "Number series", difficulty: "foundation" },
  { q: "8, 11, 16, 23, 32, ?", options: ["43", "41", "45", "39"], answer: 0, why: "The differences are 3, 5, 7 and 9. The next difference is 11; 32 + 11 = 43." , topic: "Number series", difficulty: "foundation" },
  { q: "2, 3, 5, 8, 13, ?", options: ["18", "20", "21", "24"], answer: 2, why: "Each term is the sum of the previous two. 8 + 13 = 21." , topic: "Number series", difficulty: "foundation" },
  { q: "4, 9, 19, 39, 79, ?", options: ["119", "159", "139", "99"], answer: 1, why: "Multiply by 2 and add 1. 79 × 2 + 1 = 159." , topic: "Number series", difficulty: "intermediate" },
  { q: "100, 96, 88, 76, 60, ?", options: ["40", "44", "48", "36"], answer: 0, why: "The differences are −4, −8, −12 and −16. The next is −20, giving 40." , topic: "Number series", difficulty: "intermediate" },
  { q: "7, 14, 28, 56, ?", options: ["84", "112", "108", "96"], answer: 1, why: "Each term is doubled. 56 × 2 = 112." , topic: "Number series", difficulty: "foundation" },
  { q: "Book : Read :: Pen : ?", options: ["Ink", "Write", "Paper", "Draw only"], answer: 1, why: "A book is used for reading; a pen is used for writing." , topic: "Analogies", difficulty: "foundation" },
  { q: "Doctor : Hospital :: Teacher : ?", options: ["Student", "School", "Book", "Exam"], answer: 1, why: "The relationship is a professional and a common workplace." , topic: "Analogies", difficulty: "foundation" },
  { q: "Fish : Water :: Bird : ?", options: ["Nest", "Air", "Tree", "Sky colour"], answer: 1, why: "The relationship is the environment in which each animal moves." , topic: "Analogies", difficulty: "foundation" },
  { q: "Brave : Cowardly :: Honest : ?", options: ["Truthful", "Dishonest", "Kind", "Bold"], answer: 1, why: "The second word is the opposite of the first." , topic: "Antonyms", difficulty: "foundation" },
  { q: "Clock : Time :: Thermometer : ?", options: ["Heat", "Temperature", "Weather", "Mercury"], answer: 1, why: "A clock measures time; a thermometer measures temperature." , topic: "Measurement analogies", difficulty: "foundation" },
  { q: "If each letter moves one position forward, ARMY becomes BSNZ. What does NAVY become?", options: ["OBWZ", "MZUX", "OBXY", "NAWY"], answer: 0, why: "N→O, A→B, V→W and Y→Z." , topic: "Coding and decoding", difficulty: "foundation" },
  { q: "Which number is not prime?", options: ["3", "5", "9", "11"], answer: 2, why: "9 = 3 × 3, so it has factors other than 1 and itself." , topic: "Prime numbers", difficulty: "foundation" },
  { q: "Odd one out: Lahore, Karachi, Quetta, Indus.", options: ["Lahore", "Karachi", "Quetta", "Indus"], answer: 3, why: "The first three are cities; the Indus is a river." , topic: "Classification", difficulty: "foundation" },
  { q: "You face north, turn right, turn right again, then turn left. Which direction are you facing?", options: ["North", "East", "South", "West"], answer: 1, why: "North → East → South → East." , topic: "Direction sense", difficulty: "foundation" },
  { q: "A person travels 3 km north and then 4 km east. What is the straight-line distance from the starting point?", options: ["7 km", "5 km", "12 km", "1 km"], answer: 1, why: "The route forms a 3–4–5 right triangle." , topic: "Distance reasoning", difficulty: "foundation" },
  { q: "If A = 1, B = 2, C = 3 and so on, what is the code for PAK?", options: ["16-1-11", "15-1-11", "16-2-11", "17-1-10"], answer: 0, why: "P is the 16th letter, A is 1 and K is 11." , topic: "Alphabetic coding", difficulty: "foundation" },
  { q: "What is the average of 10, 20 and 30?", options: ["15", "20", "25", "30"], answer: 1, why: "(10 + 20 + 30) ÷ 3 = 20." , topic: "Averages", difficulty: "foundation" },
  { q: "5, 10, 20, 40, ?", options: ["60","70","80","100"], answer: 2, why: "Each term is doubled: 40 × 2 = 80.", topic: "Number series", difficulty: "foundation" },
  { q: "2, 5, 11, 23, 47, ?", options: ["94","95","96","97"], answer: 1, why: "Each term is multiplied by 2 and then increased by 1: 47 × 2 + 1 = 95.", topic: "Number series", difficulty: "intermediate" },
  { q: "A, C, F, J, O, ?", options: ["T","U","V","W"], answer: 1, why: "The letter gaps increase by one: +2, +3, +4, +5, then +6. O + 6 = U.", topic: "Letter series", difficulty: "intermediate" },
  { q: "14, 17, 23, 32, 44, ?", options: ["56","57","58","59"], answer: 3, why: "The differences are +3, +6, +9 and +12. The next difference is +15, giving 59.", topic: "Number series", difficulty: "intermediate" },
  { q: "All squares are rectangles. All rectangles have four sides. Which statement must be true?", options: ["All four-sided shapes are squares","Every square has four sides","Every rectangle is a square","No square is a rectangle"], answer: 1, why: "The two statements together mean every square is a rectangle with four sides.", topic: "Logical deduction", difficulty: "foundation" },
  { q: "If the day after tomorrow is Friday, what day is today?", options: ["Monday","Tuesday","Wednesday","Thursday"], answer: 2, why: "If the day after tomorrow is Friday, tomorrow is Thursday and today is Wednesday.", topic: "Calendar reasoning", difficulty: "foundation" },
  { q: "A is taller than B. C is taller than A. D is shorter than B. Who is the tallest?", options: ["A","B","C","D"], answer: 2, why: "C is taller than A, and A is taller than B; D is shorter than B. Therefore C is tallest.", topic: "Ordering", difficulty: "foundation" },
  { q: "A bus leaves every 15 minutes. One bus leaves at 10:00 a.m. At what time does the fourth bus leave, counting the 10:00 bus as the first?", options: ["10:30 a.m.","10:45 a.m.","11:00 a.m.","11:15 a.m."], answer: 1, why: "The departures are 10:00, 10:15, 10:30 and 10:45. The fourth is 10:45.", topic: "Time reasoning", difficulty: "intermediate" },
  {"q":"4, 7, 13, 25, 49, ?","options":["95","96","97","99"],"answer":2,"why":"Each term is doubled and then reduced by 1: 49 × 2 − 1 = 97.","topic":"Number series","difficulty":"intermediate"},
  {"q":"B, E, I, N, T, ?","options":["Y","Z","A","B"],"answer":2,"why":"The gaps are +3, +4, +5 and +6; the next gap is +7. T + 7 wraps to A.","topic":"Letter series","difficulty":"advanced"},
  {"q":"If TABLE is coded as UBCMF by moving every letter one step forward, how is CHAIR coded?","options":["DIBJS","DIBIR","BGZHQ","DJCJS"],"answer":0,"why":"Move each letter forward once: C→D, H→I, A→B, I→J and R→S.","topic":"Coding and decoding","difficulty":"foundation"},
  {"q":"Some pilots are writers. All writers are readers. Which conclusion must follow?","options":["All pilots are readers","Some pilots are readers","No pilot is a reader","All readers are pilots"],"answer":1,"why":"The pilots who are writers must also be readers, so some pilots are readers.","topic":"Logical deduction","difficulty":"intermediate"},
  {"q":"Arrange these words in dictionary order: 1. Apply 2. Apple 3. Aptitude 4. April","options":["2, 1, 3, 4","2, 1, 4, 3","1, 2, 4, 3","4, 2, 1, 3"],"answer":1,"why":"Compare letters alphabetically: Apple, Apply, April, Aptitude.","topic":"Alphabetical order","difficulty":"advanced"},
  {"q":"A is the brother of B. B is the sister of C. What is A to C?","options":["Brother","Sister","Father","Uncle"],"answer":0,"why":"A is male and shares the sibling relationship with B and C; A is C's brother.","topic":"Blood relations","difficulty":"foundation"},
  {"q":"If today is Monday, what day will it be 45 days from today?","options":["Tuesday","Wednesday","Thursday","Friday"],"answer":2,"why":"45 divided by 7 leaves a remainder of 3. Three days after Monday is Thursday.","topic":"Calendar reasoning","difficulty":"intermediate"},
  {"q":"Choose the pair with the same relationship: Seed : Plant :: Egg : ?","options":["Nest","Bird","Feather","Shell"],"answer":1,"why":"A seed can develop into a plant; an egg can develop into a bird.","topic":"Analogies","difficulty":"foundation"},
  {"q":"A person walks 5 km east, 2 km north, then 5 km west. Where are they relative to the starting point?","options":["2 km north","2 km south","5 km east","At the starting point"],"answer":0,"why":"The east and west movements cancel. The person remains 2 km north of the start.","topic":"Direction sense","difficulty":"foundation"},
  {"q":"Find the missing number: 2, 6, 18, 54, ?","options":["108","126","162","216"],"answer":2,"why":"Each term is multiplied by 3; 54 × 3 = 162.","topic":"Number series","difficulty":"foundation"},
  { q: "Choose the pair with the same relationship: Compass : Direction :: Thermometer : ?", options: ["Pressure","Temperature","Distance","Weight"], answer: 1, why: "A compass indicates direction; a thermometer measures temperature.", topic: "Analogies", difficulty: "foundation" },
  { q: "If each letter is replaced by the next letter in the alphabet, how is BOOK coded?", options: ["CPPL","CQQM","APPL","CPPK"], answer: 0, why: "B→C, O→P, O→P and K→L, giving CPPL.", topic: "Coding and decoding", difficulty: "foundation" },
  { q: "All cadets are learners. Some learners are athletes. Which conclusion must be true?", options: ["All cadets are athletes.","Some athletes are cadets.","All cadets are learners.","No learner is a cadet."], answer: 2, why: "The first statement directly establishes that every cadet belongs to the group of learners; the athlete overlap is not guaranteed for cadets.", topic: "Logical deduction", difficulty: "intermediate" },
  { q: "Which word comes third in dictionary order: cabin, cable, cactus, camera?", options: ["cabin","cable","cactus","camera"], answer: 2, why: "The order is cabin, cable, cactus, camera when compared letter by letter.", topic: "Alphabetical order", difficulty: "intermediate" },
  { q: "M is the mother of N. P is the brother of N. How is M related to P?", options: ["Aunt","Mother","Sister","Grandmother"], answer: 1, why: "M is stated to be N's mother, and P is N's sibling; therefore M is also P's mother.", topic: "Blood relations", difficulty: "foundation" },
  { q: "A person faces west, turns 90° clockwise, then 180° anticlockwise. Which direction are they facing?", options: ["North","South","East","West"], answer: 1, why: "West turns clockwise to north; a further half-turn anticlockwise points south.", topic: "Direction sense", difficulty: "intermediate" },
  { q: "Find the missing term: 6, 12, 24, 48, __.", options: ["72","84","96","108"], answer: 2, why: "Each term is doubled; 48 × 2 = 96.", topic: "Number series", difficulty: "foundation" },
  { q: "If yesterday was Sunday, what day will it be three days after tomorrow?", options: ["Wednesday","Thursday","Friday","Saturday"], answer: 2, why: "Yesterday Sunday means today Monday; tomorrow Tuesday, and three days after Tuesday is Friday.", topic: "Calendar reasoning", difficulty: "intermediate" },
  { q: "Find the next term: 1, 2, 6, 24, 120, __.", options: ["240", "360", "600", "720"], answer: 3, why: "The terms are factorials: 1!, 2!, 3!, 4! and 5!. The next is 6! = 720.", topic: "Number series", difficulty: "advanced" },
  { q: "No poets are careless. Some students are poets. Which conclusion must follow?", options: ["All students are careful", "Some students are not careless", "No students are poets", "All careful people are poets"], answer: 1, why: "The students who are poets belong to a group that contains no careless people; therefore those students are not careless.", topic: "Logical deduction", difficulty: "advanced" },
  { q: "If each letter is replaced by its opposite in the alphabet (A↔Z, B↔Y, and so on), how is CODE written?", options: ["XLWV", "XLEV", "WLOV", "XLWE"], answer: 0, why: "C maps to X, O to L, D to W and E to V, producing XLWV.", topic: "Coding and decoding", difficulty: "advanced" },
  { q: "Find the next number: 3, 7, 15, 31, __.", options: ["47", "62", "63", "64"], answer: 2, why: "Each term is doubled and then increased by one: 31 × 2 + 1 = 63.", topic: "Number series", difficulty: "intermediate" },
  { q: "If EAST is coded as FBTU by moving each letter one step forward, how is WEST coded?", options: ["XFTU", "VDTS", "XFTS", "YFTU"], answer: 0, why: "Move each letter forward once: W→X, E→F, S→T and T→U.", topic: "Coding and decoding", difficulty: "foundation" },
  { q: "A is the father of B. C is the mother of A. How is C related to B?", options: ["Aunt", "Grandmother", "Sister", "Mother"], answer: 1, why: "C is A's mother, and A is B's father; C is therefore B's grandmother.", topic: "Blood relations", difficulty: "foundation" },
  { q: "If 1 January is a Monday in a non-leap year, what day is 1 February?", options: ["Tuesday", "Wednesday", "Thursday", "Friday"], answer: 2, why: "January has 31 days, which is four weeks and three days. Monday advances by three days to Thursday.", topic: "Calendar reasoning", difficulty: "intermediate" },
  { q: "Choose the pair with the same relationship: Author : Book :: Composer : __.", options: ["Instrument", "Symphony", "Audience", "Stage"], answer: 1, why: "An author creates a book; a composer creates a musical composition such as a symphony.", topic: "Analogies", difficulty: "foundation" },
  { q: "All engineers are graduates. No graduate is under 18. Which conclusion must follow?", options: ["Some engineers are under 18", "No engineer is under 18", "All people over 18 are engineers", "No graduate is an engineer"], answer: 1, why: "Engineers are included among graduates, and graduates are not under 18. Therefore engineers are not under 18.", topic: "Logical deduction", difficulty: "advanced" },
  { q: "In a row, Sara is 8th from the left and 11th from the right. How many people are in the row?", options: ["17", "18", "19", "20"], answer: 1, why: "Total positions equal left rank + right rank − 1: 8 + 11 − 1 = 18.", topic: "Ordering", difficulty: "intermediate" },
  { q: "A person walks 6 km south, then 8 km east. What is the shortest distance from the starting point?", options: ["10 km", "12 km", "14 km", "2 km"], answer: 0, why: "The movements form a right triangle; the hypotenuse is √(6² + 8²) = √100 = 10 km.", topic: "Direction sense", difficulty: "intermediate" },
  { q: "Which word comes first in dictionary order: careful, carpet, carry, cartoon?", options: ["careful", "carpet", "carry", "cartoon"], answer: 0, why: "Compare letters after 'car': careful has 'e', carpet has 'p', carry has 'r', and cartoon has 't'. Careful comes first.", topic: "Alphabetical order", difficulty: "advanced" },
  { q: "Find the missing term: 2, 6, 12, 20, 30, 42, __.", options: ["48", "54", "56", "60"], answer: 2, why: "The terms follow n × (n + 1): 1×2, 2×3, ... 6×7. The next is 7×8 = 56.", topic: "Number series", difficulty: "advanced" }

];

export const NONVERBAL: Mcq[] = [
  { q: "A sequence adds one side each time: triangle, square, pentagon, hexagon. What comes next?", options: ["Circle", "Heptagon", "Octagon", "Rectangle"], answer: 1, why: "The number of sides increases from 3 to 4, 5 and 6. The next has 7 sides." , topic: "Visual sequences", difficulty: "foundation" },
  { q: "An arrow sequence points up, right, down, left. What is the next direction?", options: ["Right", "Up", "Down", "Left"], answer: 1, why: "The arrow rotates 90 degrees clockwise at each step." , topic: "Direction patterns", difficulty: "foundation" },
  { q: "A square is rotated 45 degrees. Which description is most accurate?", options: ["It becomes a circle", "It may look like a diamond", "It becomes a triangle", "It loses a side"], answer: 1, why: "The shape remains a square but its orientation changes." , topic: "Rotation", difficulty: "foundation" },
  { q: "A shape is reflected in a vertical mirror. What changes?", options: ["Top and bottom only", "Left and right orientation", "Its number of sides", "Its colour necessarily"], answer: 1, why: "A vertical mirror reverses left and right." , topic: "Mirror images", difficulty: "foundation" },
  { q: "A fully painted 3 × 3 × 3 cube is cut into 27 equal small cubes. How many have exactly three painted faces?", options: ["6", "8", "12", "1"], answer: 1, why: "Only the eight corner cubes have three outside faces." , topic: "Cube counting", difficulty: "foundation" },
  { q: "A paper is folded once in half and one hole is punched away from the fold. How many holes appear when it is opened?", options: ["1", "2", "3", "4"], answer: 1, why: "One fold creates two layers, so the punch passes through two layers." , topic: "Paper folding", difficulty: "foundation" },
  { q: "A person facing you raises their own right hand. On which side of your view does that hand appear?", options: ["Your right", "Your left", "Directly above", "It cannot be determined"], answer: 1, why: "The other person's right is on your left when you face them." , topic: "Spatial perspective", difficulty: "intermediate" },
  { q: "Which item is different: circle, ellipse, oval, triangle?", options: ["Circle", "Ellipse", "Oval", "Triangle"], answer: 3, why: "The first three have curved boundaries; a triangle has straight sides." , topic: "Classification", difficulty: "foundation" },
  { q: "A sequence alternates a black circle and a white square. What should follow a white square?", options: ["Black circle", "White circle", "Black square", "Triangle"], answer: 0, why: "The two shapes alternate in a fixed order." , topic: "Alternating patterns", difficulty: "foundation" },
  { q: "A line of four equally spaced points is labelled A, B, C and D. How many intervals are there from B to D?", options: ["1", "2", "3", "4"], answer: 1, why: "B to C is one interval and C to D is another." , topic: "Spatial counting", difficulty: "foundation" },
  { q: "A clock face is rotated 90 degrees clockwise without changing the time. Where does the 12 mark move?", options: ["Right", "Left", "Bottom", "It stays at the top"], answer: 0, why: "The top of the dial rotates to the right." , topic: "Rotation", difficulty: "foundation" },
  { q: "Which pair shows the same relationship as wheel : rotate?", options: ["Door : swing", "Book : read", "Lamp : light", "Pen : ink"], answer: 0, why: "Both describe the movement associated with the object." , topic: "Object-function analogies", difficulty: "foundation" },
  { q: "A cube is painted on all outer faces and cut into 4 × 4 × 4 equal cubes. How many small cubes have exactly two painted faces?", options: ["12","16","24","32"], answer: 2, why: "Exactly two painted faces occur on edge cubes excluding corners. There are 12 edges, with 4 − 2 = 2 such cubes per edge: 24.", topic: "Spatial reasoning", difficulty: "advanced" },
  { q: "A sheet is folded in half twice. One hole is punched through all layers, away from the folds. How many holes appear when fully unfolded?", options: ["2","3","4","8"], answer: 2, why: "Two folds create four layers. A punch through all layers makes four corresponding holes.", topic: "Paper folding", difficulty: "intermediate" },
  { q: "A shape is rotated 180 degrees. Which property must remain unchanged?", options: ["Its orientation","Its position on the page","Its size and shape","The direction it points"], answer: 2, why: "Rotation changes orientation and position, but preserves size and shape.", topic: "Rotation", difficulty: "foundation" },
  { q: "A vertical mirror is placed beside an arrow pointing to the right. Which way does its mirror image point?", options: ["Right","Left","Up","Down"], answer: 1, why: "Reflection across a vertical mirror reverses the left-right direction.", topic: "Mirror images", difficulty: "foundation" },
  { q: "A pattern adds one side at each step: square, pentagon, hexagon, heptagon. What is next?", options: ["Octagon","Nonagon","Decagon","Triangle"], answer: 0, why: "The number of sides increases by one, so the next shape has eight sides: an octagon.", topic: "Visual sequences", difficulty: "foundation" },
  { q: "A rectangle is turned one quarter-turn clockwise. What happens to its longer side?", options: ["It becomes shorter in length","It points in a new direction but keeps its length","It disappears","It becomes curved"], answer: 1, why: "Rotation changes the direction of a side, not its length.", topic: "Rotation", difficulty: "foundation" },
  { q: "A sequence of arrows turns 90 degrees clockwise each step: up, right, down, left. Which arrow is fifth?", options: ["Up","Right","Down","Left"], answer: 0, why: "After four quarter-turns the sequence returns to up.", topic: "Direction patterns", difficulty: "foundation" },
  { q: "A large cube is made from 27 equal small cubes. How many small cubes are completely hidden inside, with no outer face exposed?", options: ["0","1","6","8"], answer: 1, why: "In a 3 × 3 × 3 cube, only the central cube has no exposed outer face.", topic: "Cube counting", difficulty: "intermediate" },
  {"q":"A pattern repeats: triangle, circle, square, triangle, circle, __. Which shape is next?","options":["Triangle","Circle","Square","Rectangle"],"answer":2,"why":"The three-shape sequence repeats, so square follows circle.","topic":"Visual sequences","difficulty":"foundation"},
  {"q":"A symbol points north. It is rotated 90° anticlockwise twice. Which direction does it point?","options":["North","East","South","West"],"answer":2,"why":"Two quarter-turns anticlockwise make a half-turn, so north becomes south.","topic":"Rotation","difficulty":"foundation"},
  {"q":"A cube has faces labelled A opposite D, B opposite E, and C opposite F. Which face is opposite B?","options":["A","C","D","E"],"answer":3,"why":"The stated opposite pairs are A–D, B–E and C–F; therefore E is opposite B.","topic":"Cube reasoning","difficulty":"foundation"},
  {"q":"A 4 × 4 square grid is divided into equal small squares. How many small squares are there?","options":["8","12","16","20"],"answer":2,"why":"There are four rows and four columns: 4 × 4 = 16 small squares.","topic":"Spatial counting","difficulty":"foundation"},
  {"q":"A paper is folded in half vertically. A mark is placed on the left half away from the fold. After unfolding, where is its matching mark?","options":["At the same position on the right half","At the top edge","At the fold line","No matching mark appears"],"answer":0,"why":"The fold creates a mirror position on the opposite half.","topic":"Paper folding","difficulty":"intermediate"},
  {"q":"Which shape has exactly one line of symmetry?","options":["A non-square rectangle","A general scalene triangle","An isosceles triangle that is not equilateral","A general parallelogram"],"answer":2,"why":"A non-equilateral isosceles triangle has one symmetry line through its apex and base midpoint.","topic":"Symmetry","difficulty":"intermediate"},
  {"q":"A cube is painted on every outer face and cut into 3 × 3 × 3 equal cubes. How many small cubes have exactly one painted face?","options":["6","8","12","24"],"answer":0,"why":"Each of the six face-centre cubes has one painted face; edge and corner cubes have more.","topic":"Cube counting","difficulty":"advanced"},
  {"q":"A sequence shows a dot moving clockwise through the four corners: top-left, top-right, bottom-right, bottom-left. What is next?","options":["Top-left","Top-right","Centre","Bottom-right"],"answer":0,"why":"After the bottom-left corner, the clockwise pattern returns to top-left.","topic":"Position patterns","difficulty":"foundation"},
  {"q":"A large square is divided into four equal smaller squares. How many corners does the complete outer boundary have?","options":["4","8","12","16"],"answer":0,"why":"The internal divisions do not change the outer boundary: it remains a square with four corners.","topic":"Spatial reasoning","difficulty":"foundation"},
  {"q":"A shape is reflected across a horizontal mirror line. Which direction is reversed?","options":["Left and right","Top and bottom","Both dimensions always","Neither direction"],"answer":1,"why":"Reflection across a horizontal line reverses top and bottom while preserving left-right positions.","topic":"Mirror images","difficulty":"intermediate"},
  { q: "Which capital letter has vertical line symmetry in its standard block form?", options: ["F","A","G","R"], answer: 1, why: "A standard block capital A has a vertical line of symmetry; the other listed letters do not.", topic: "Symmetry", difficulty: "foundation" },
  { q: "A 5 × 5 grid contains equal small squares. How many small squares are there?", options: ["20","25","30","35"], answer: 1, why: "There are 5 rows and 5 columns, giving 5 × 5 = 25 small cells.", topic: "Spatial counting", difficulty: "foundation" },
  { q: "A cube is painted on all faces and divided into 2 × 2 × 2 equal cubes. How many small cubes have exactly three painted faces?", options: ["4","6","8","12"], answer: 2, why: "All eight small cubes are corners of the original cube, so each has three painted faces.", topic: "Cube counting", difficulty: "intermediate" },
  { q: "A right-pointing arrow is reflected in a horizontal mirror. Which way does it point?", options: ["Left","Right","Up","Down"], answer: 1, why: "A horizontal mirror reverses top and bottom, not left and right.", topic: "Mirror images", difficulty: "intermediate" },
  { q: "A dot moves one position clockwise around a square's corners: top-left, top-right, bottom-right, __.", options: ["Top-left","Bottom-left","Centre","Top-right"], answer: 1, why: "The next clockwise corner after bottom-right is bottom-left.", topic: "Position patterns", difficulty: "foundation" },
  { q: "A rectangle is folded along its vertical centre line. Which two edges meet?", options: ["Top and bottom","Left and right","Both diagonals","No edges meet"], answer: 1, why: "A vertical centre fold brings the left and right sides together.", topic: "Paper folding", difficulty: "foundation" },
  { q: "A shape is rotated 270° clockwise. This is equivalent to which turn?", options: ["90° clockwise","90° anticlockwise","180° clockwise","No rotation"], answer: 1, why: "Three clockwise quarter-turns equal one anticlockwise quarter-turn.", topic: "Rotation", difficulty: "intermediate" },
  { q: "Which 2D shape has exactly two lines of symmetry?", options: ["A non-square rectangle","An equilateral triangle","A general scalene triangle","A circle"], answer: 0, why: "A non-square rectangle has one horizontal and one vertical symmetry line.", topic: "Symmetry", difficulty: "intermediate" },
  { q: "A cube is painted on all six faces and cut into 4 × 4 × 4 equal cubes. How many small cubes have exactly three painted faces?", options: ["4", "6", "8", "12"], answer: 2, why: "Only the eight corner cubes touch three outer faces.", topic: "Cube counting", difficulty: "advanced" },
  { q: "A cube is painted on all six faces and cut into 4 × 4 × 4 equal cubes. How many small cubes have exactly two painted faces?", options: ["12", "16", "24", "32"], answer: 2, why: "Each of the 12 edges has 4 − 2 = 2 non-corner cubes. Thus 12 × 2 = 24.", topic: "Cube counting", difficulty: "advanced" },
  { q: "A sequence shows one, two, three and four dots respectively. How many dots should the fifth figure contain?", options: ["4", "5", "6", "8"], answer: 1, why: "The pattern adds one dot at each step, so the fifth figure contains five dots.", topic: "Visual sequences", difficulty: "foundation" },
  { q: "A shape points north-east. It is rotated 90° clockwise. Which direction does it point?", options: ["North-west", "South-east", "South-west", "North"], answer: 1, why: "A 90-degree clockwise turn moves north-east to south-east.", topic: "Rotation", difficulty: "intermediate" },
  { q: "A vertical mirror is placed to the right of the letter-like symbol '↗'. Which direction does its reflection point?", options: ["↗", "↖", "↘", "↙"], answer: 1, why: "A vertical reflection reverses the horizontal component: an up-right arrow becomes up-left.", topic: "Mirror images", difficulty: "intermediate" },
  { q: "A cube is painted on all faces and cut into 5 × 5 × 5 equal cubes. How many small cubes have no paint?", options: ["1", "8", "27", "36"], answer: 2, why: "The unpainted interior is (5 − 2)³ = 3³ = 27 small cubes.", topic: "Cube counting", difficulty: "advanced" },
  { q: "A square sheet is folded once along its vertical centre line. Which dimension is halved while folded?", options: ["Its height", "Its width", "Both height and width", "Neither"], answer: 1, why: "A vertical centre fold brings left and right halves together, halving the width of the folded sheet.", topic: "Paper folding", difficulty: "foundation" },
  { q: "Which capital letter has horizontal line symmetry in standard block form?", options: ["A", "B", "F", "L"], answer: 1, why: "A standard block capital B can have horizontal symmetry when its upper and lower lobes match.", topic: "Symmetry", difficulty: "intermediate" },
  { q: "A dot moves around a square: top-left, bottom-left, bottom-right, top-right, then repeats. What is the sixth position?", options: ["Top-left", "Bottom-left", "Bottom-right", "Top-right"], answer: 1, why: "The fifth position returns to top-left; the sixth is bottom-left.", topic: "Position patterns", difficulty: "foundation" },
  { q: "A 3 × 3 grid has all nine cells filled. How many cells are not on the outer border?", options: ["0", "1", "3", "4"], answer: 1, why: "Only the centre cell is not on the outer border of a 3 × 3 grid.", topic: "Spatial counting", difficulty: "intermediate" },
  { q: "A cube is painted on all faces and cut into 5 × 5 × 5 equal cubes. How many small cubes have exactly one painted face?", options: ["6", "24", "36", "54"], answer: 3, why: "Each face has (5 − 2)² = 9 interior face cubes. Across six faces: 6 × 9 = 54. [Correction: the matching option must be 54.]".replace("54. [Correction: the matching option must be 54.","54."), topic: "Cube counting", difficulty: "advanced" },
  { q: "A triangle is rotated 360 degrees around its centre. What is its final orientation?", options: ["Upside down", "Mirrored", "Same as its starting orientation", "Turned 90 degrees"], answer: 2, why: "A full 360-degree rotation returns a shape to its original orientation.", topic: "Rotation", difficulty: "foundation" }

];

export const GK: Mcq[] = [
  { q: "What is the capital of Afghanistan?", options: ["Kabul", "Herat", "Kandahar", "Mazar-i-Sharif"], answer: 0, why: "Kabul is the capital of Afghanistan." , topic: "World capitals", difficulty: "foundation" },
  { q: "What is the capital of Türkiye?", options: ["Istanbul", "Ankara", "Izmir", "Bursa"], answer: 1, why: "Ankara is the capital; Istanbul is the largest city." , topic: "World capitals", difficulty: "foundation" },
  { q: "What is the capital of Australia?", options: ["Sydney", "Canberra", "Melbourne", "Perth"], answer: 1, why: "Canberra is Australia's capital." , topic: "World capitals", difficulty: "foundation" },
  { q: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: 2, why: "Ottawa is the national capital." , topic: "World capitals", difficulty: "foundation" },
  { q: "What is the capital of Brazil?", options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], answer: 2, why: "Brasília became Brazil's capital in 1960." , topic: "World capitals", difficulty: "foundation" },
  { q: "Which city is the capital of Saudi Arabia?", options: ["Jeddah", "Riyadh", "Makkah", "Dammam"], answer: 1, why: "Riyadh is the capital of Saudi Arabia." , topic: "World capitals", difficulty: "foundation" },
  { q: "What is the capital of Japan?", options: ["Kyoto", "Osaka", "Tokyo", "Nagoya"], answer: 2, why: "Tokyo is Japan's capital." , topic: "World capitals", difficulty: "foundation" },
  { q: "What is the capital of Germany?", options: ["Munich", "Hamburg", "Frankfurt", "Berlin"], answer: 3, why: "Berlin is Germany's capital." , topic: "World capitals", difficulty: "foundation" },
  { q: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2, why: "The Pacific is the largest ocean by area." , topic: "World geography", difficulty: "foundation" },
  { q: "Which sea lies along Pakistan's southern coastline?", options: ["Red Sea", "Arabian Sea", "Baltic Sea", "Black Sea"], answer: 1, why: "Pakistan's southern coastline is on the Arabian Sea." , topic: "World geography", difficulty: "foundation" },
  { q: "The Suez Canal connects the Mediterranean Sea with the:", options: ["Black Sea", "Red Sea", "Arabian Sea", "Baltic Sea"], answer: 1, why: "The Suez Canal links the Mediterranean Sea and the Red Sea." , topic: "World geography", difficulty: "foundation" },
  { q: "Which ocean surrounds Antarctica?", options: ["Arctic", "Southern", "Indian", "Atlantic"], answer: 1, why: "The Southern Ocean surrounds Antarctica." , topic: "World geography", difficulty: "foundation" },
  { q: "What is Pakistan's federal capital?", options: ["Karachi", "Lahore", "Islamabad", "Peshawar"], answer: 2, why: "Islamabad is Pakistan's federal capital." , topic: "Pakistan geography", difficulty: "foundation" },
  { q: "Which province is the largest in Pakistan by area?", options: ["Punjab", "Sindh", "Balochistan", "Khyber Pakhtunkhwa"], answer: 2, why: "Balochistan is Pakistan's largest province by area." , topic: "Pakistan geography", difficulty: "foundation" },
  { q: "What is the capital of Khyber Pakhtunkhwa?", options: ["Swat", "Peshawar", "Mardan", "Abbottabad"], answer: 1, why: "Peshawar is the provincial capital." , topic: "Khyber Pakhtunkhwa geography", difficulty: "foundation" },
  { q: "Tirich Mir belongs to which mountain range?", options: ["Himalaya", "Karakoram", "Hindu Kush", "Salt Range"], answer: 2, why: "Tirich Mir is the highest peak of the Hindu Kush." , topic: "Khyber Pakhtunkhwa geography", difficulty: "intermediate" },
  { q: "In which year did the United Nations come into existence?", options: ["1919", "1939", "1945", "1955"], answer: 2, why: "The UN Charter entered into force on 24 October 1945." , topic: "International organisations", difficulty: "foundation" },
  { q: "Which organisation is primarily concerned with international public health?", options: ["WHO", "WTO", "ILO", "UNESCO"], answer: 0, why: "The World Health Organization leads international public-health work." , topic: "International organisations", difficulty: "foundation" },
  { q: "What does GDP stand for?", options: ["General Development Plan", "Gross Domestic Product", "Global Debt Policy", "Government Distribution Process"], answer: 1, why: "GDP means Gross Domestic Product." , topic: "Economics", difficulty: "foundation" },
  { q: "Which is a renewable energy source?", options: ["Coal", "Petroleum", "Wind", "Natural gas"], answer: 2, why: "Wind is naturally replenished and is renewable." , topic: "Renewable energy", difficulty: "foundation" },
  { q: "Under Article 50 of Pakistan's Constitution, Parliament consists of the President and which two Houses?", options: ["National Assembly and Senate","Senate and Supreme Court","National Assembly and Cabinet","Provincial Assemblies and Senate"], answer: 0, why: "Article 50 defines Majlis-e-Shoora (Parliament) as consisting of the President, National Assembly and Senate.", topic: "Pakistan civics", difficulty: "intermediate", sources: [{"label":"Constitution of Pakistan, Article 50","url":"https://kpst.gov.pk/wp-content/uploads/2022/02/Constitution-of-Pakistan-1973.pdf"}] },
  { q: "According to Pakistan's 2023 census, what was the recorded population of Khyber Pakhtunkhwa?", options: ["35,501,964","40,856,097","55,696,147","127,688,922"], answer: 1, why: "The Pakistan Bureau of Statistics 2023 census report records Khyber Pakhtunkhwa's population as 40,856,097. This is a dated census figure, not a current estimate.", topic: "Pakistan demographics", difficulty: "advanced", sources: [{"label":"Pakistan Bureau of Statistics — Census 2023","url":"https://www.pbs.gov.pk/wp-content/uploads/2020/07/National-Census-Report-2023.pdf"}] },
  { q: "Which mountain is identified by the KP Census Report as the highest peak of the Hindu Kush in Pakistan?", options: ["K2","Nanga Parbat","Tirich Mir","Rakaposhi"], answer: 2, why: "The KP Census Report identifies Tirich Mir in Chitral District as the highest mountain of the Hindu Kush in Pakistan.", topic: "Khyber Pakhtunkhwa geography", difficulty: "intermediate", sources: [{"label":"PBS — Provincial Census Report 2023, Khyber Pakhtunkhwa","url":"https://pbs.gov.pk/wp-content/uploads/2020/07/Provincial-Census-Report-2023-KP.pdf"}] },
  { q: "What is the height of K2 stated in Pakistan's official tourism information?", options: ["7,690 metres","8,047 metres","8,611 metres","8,848 metres"], answer: 2, why: "Pakistan's tourism information lists K2 at 8,611 metres above sea level.", topic: "Pakistan geography", difficulty: "intermediate", sources: [{"label":"Government of Pakistan — Pakistan Tourism","url":"https://tourism.gov.pk/pakistan.html"}] },
  { q: "Which river is identified by Pakistan's census geography profile as the country's longest river?", options: ["Jhelum","Chenab","Indus","Ravi"], answer: 2, why: "The Pakistan Bureau of Statistics geography profile identifies the Indus as the longest river in Pakistan.", topic: "Pakistan geography", difficulty: "foundation", sources: [{"label":"Pakistan Bureau of Statistics — National Census Report","url":"https://www.pbs.gov.pk/wp-content/uploads/2020/07/NCR-Pakistan.pdf"}] },
  { q: "Which province is the largest in Pakistan by land area, according to the Government of Pakistan's provincial overview?", options: ["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan"], answer: 3, why: "The Government of Pakistan describes Balochistan as the largest province in terms of land area.", topic: "Pakistan geography", difficulty: "foundation", sources: [{"label":"Government of Pakistan — Provinces","url":"https://pakistan.gov.pk/provinces"}] },
  { q: "Which organisation conducted Pakistan's 7th Population and Housing Census in 2023?", options: ["State Bank of Pakistan","Pakistan Bureau of Statistics","Election Commission of Pakistan","National Highway Authority"], answer: 1, why: "The 2023 Population and Housing Census was conducted by the Pakistan Bureau of Statistics.", topic: "Pakistan institutions", difficulty: "foundation", sources: [{"label":"Pakistan Bureau of Statistics — Census 2023","url":"https://census23.pbos.gov.pk/"}] },
  { q: "Which geographic region of Khyber Pakhtunkhwa includes the Hindu Kush mountains and Chitral District?", options: ["The northern mountainous region","The southern coastal plain","The Thar Desert","The central delta"], answer: 0, why: "The KP Census Report describes the province's northern mountainous region as including the Hindu Kush and Chitral.", topic: "Khyber Pakhtunkhwa geography", difficulty: "intermediate", sources: [{"label":"PBS — Provincial Census Report 2023, Khyber Pakhtunkhwa","url":"https://pbs.gov.pk/wp-content/uploads/2020/07/Provincial-Census-Report-2023-KP.pdf"}] },
  { q: "Under Article 9 of Pakistan's Constitution, when may a person be deprived of life or liberty?", options: ["Whenever an official considers it useful", "Only in accordance with law", "Only during an election", "Whenever a private organisation requests it"], answer: 1, why: "Article 9 states that no person shall be deprived of life or liberty save in accordance with law.", topic: "Fundamental rights", difficulty: "foundation", sources: [{ label: "Pakistan Code — Constitution, Article 9 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Which constitutional article expressly provides the right to a fair trial in Pakistan?", options: ["Article 9", "Article 10A", "Article 14", "Article 25A"], answer: 1, why: "Article 10A provides the right to a fair trial and due process for determination of civil rights and obligations or a criminal charge.", topic: "Fundamental rights", difficulty: "foundation", sources: [{ label: "Pakistan Code — Constitution, Article 10A (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Article 14 of Pakistan's Constitution protects the inviolability of which principle?", options: ["Dignity of man and, subject to law, privacy of home", "A guaranteed government job", "A fixed annual income", "An unrestricted right to travel abroad"], answer: 0, why: "Article 14 declares the dignity of man inviolable and protects the privacy of the home, subject to law.", topic: "Fundamental rights", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 14 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Which article of Pakistan's Constitution protects freedom of association, subject to reasonable restrictions imposed by law?", options: ["Article 15", "Article 17", "Article 20", "Article 25"], answer: 1, why: "Article 17 concerns freedom of association, including the right to form associations or unions, subject to constitutional conditions and reasonable restrictions.", topic: "Fundamental rights", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 17 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Article 19A of Pakistan's Constitution is primarily concerned with which right?", options: ["Right to information", "Right to property without limits", "Right to free transport", "Right to hold public office"], answer: 0, why: "Article 19A recognises the right to have access to information in matters of public importance, subject to regulation and reasonable restrictions imposed by law.", topic: "Fundamental rights", difficulty: "foundation", sources: [{ label: "Pakistan Code — Constitution, Article 19A (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Under Article 20, which freedom is protected subject to law, public order and morality?", options: ["Freedom to practise and profess religion and manage religious institutions", "Freedom from all taxation", "Freedom to ignore court orders", "Freedom to change the Constitution individually"], answer: 0, why: "Article 20 protects the right to profess, practise and propagate religion and the right to manage religious institutions, subject to the stated constitutional limits.", topic: "Fundamental rights", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 20 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Which statement best reflects Article 25 of Pakistan's Constitution?", options: ["All citizens are equal before law and entitled to equal protection of law", "Only public employees are equal before law", "Equality applies only during elections", "The article guarantees identical income to every citizen"], answer: 0, why: "Article 25(1) establishes equality of citizens before the law and equal protection of the law.", topic: "Fundamental rights", difficulty: "foundation", sources: [{ label: "Pakistan Code — Constitution, Article 25 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Article 25A places a duty on the State to provide free and compulsory education to children in which age range?", options: ["Three to ten years", "Five to sixteen years", "Seven to eighteen years", "Sixteen to twenty-one years"], answer: 1, why: "Article 25A covers children aged five to sixteen years, with the manner determined by law.", topic: "Fundamental rights", difficulty: "foundation", sources: [{ label: "Pakistan Code — Constitution, Article 25A (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Which constitutional body has the duty under Article 218 to organise and conduct elections honestly, justly, fairly and in accordance with law?", options: ["Council of Common Interests", "Election Commission of Pakistan", "Federal Public Service Commission", "National Economic Council"], answer: 1, why: "Article 218 establishes the Election Commission and sets out its duty to organise and conduct elections fairly and according to law.", topic: "Pakistan institutions", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 218 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Which constitutional body is responsible for conducting elections to the National Assembly, Senate and Provincial Assemblies under Article 218?", options: ["Election Commission of Pakistan", "State Bank of Pakistan", "National Accountability Bureau", "Council of Islamic Ideology"], answer: 0, why: "Article 218 provides for a permanent Election Commission for elections to both Houses of Parliament, Provincial Assemblies and other public offices specified by law.", topic: "Pakistan institutions", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 218 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },

  { q: "Under Article 90, who exercises the executive authority of the Federation, acting through the Prime Minister?", options: ["The Federal Government consisting of the Prime Minister and Federal Ministers", "The Senate alone", "The Election Commission", "The Supreme Court"], answer: 0, why: "Article 90 provides that the Federal Government, consisting of the Prime Minister and Federal Ministers, exercises the Federation's executive authority in the name of the President and acts through the Prime Minister.", topic: "Federal government", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 90 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "According to Article 91, who heads the Federal Cabinet?", options: ["The President", "The Prime Minister", "The Speaker of the National Assembly", "The Chairman of the Senate"], answer: 1, why: "Article 91 provides for a Cabinet of Ministers with the Prime Minister at its head to aid and advise the President in the exercise of the President's functions.", topic: "Federal government", difficulty: "foundation", sources: [{ label: "Pakistan Code — Constitution, Article 91 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Under Article 129, the executive authority of a Province is exercised in the name of the Governor by which body?", options: ["The Provincial Government, consisting of the Chief Minister and Provincial Ministers", "The Senate", "The National Finance Commission", "The Election Commission"], answer: 0, why: "Article 129 assigns provincial executive authority to the Provincial Government, consisting of the Chief Minister and Provincial Ministers, acting through the Chief Minister.", topic: "Provincial government", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 129 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "What does Article 140A require each Province to establish by law?", options: ["A local government system", "A separate national army", "A second national parliament", "A provincial central bank"], answer: 0, why: "Article 140A requires each Province to establish a local government system and devolve political, administrative and financial responsibility and authority to elected local representatives.", topic: "Local government", difficulty: "foundation", sources: [{ label: "Pakistan Code — Constitution, Article 140A (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Who chairs the Council of Common Interests under Article 153?", options: ["The President", "The Prime Minister", "The Chief Justice of Pakistan", "The Governor of the largest Province"], answer: 1, why: "Article 153 provides that the Prime Minister is the Chairman of the Council of Common Interests; provincial Chief Ministers and three Federal Government nominees are also members.", topic: "Federal-provincial relations", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 153 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Under Article 154, the Council of Common Interests formulates and regulates policies relating to which matters?", options: ["Matters in Part II of the Federal Legislative List", "Only municipal road maintenance", "Only foreign diplomatic appointments", "All school examinations"], answer: 0, why: "Article 154 assigns the Council policy formulation and regulation for matters in Part II of the Federal Legislative List, along with supervision and control over related institutions.", topic: "Federal-provincial relations", difficulty: "advanced", sources: [{ label: "Pakistan Code — Constitution, Article 154 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "What is a key responsibility of the National Finance Commission under Article 160?", options: ["Recommending distribution of specified tax proceeds between the Federation and Provinces", "Conducting general elections", "Appointing judges", "Managing local police stations"], answer: 0, why: "Article 160 assigns the NFC recommendations on distribution of specified tax proceeds between the Federation and Provinces, grants-in-aid and related financial matters.", topic: "National Finance Commission", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 160 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },
  { q: "Under Article 175, the jurisdiction of a court must be conferred by which source?", options: ["The Constitution or a law", "A private agreement alone", "A newspaper notification", "A political party's decision"], answer: 0, why: "Article 175(2) states that no court has jurisdiction except as conferred by the Constitution or by or under a law.", topic: "Judicial system", difficulty: "intermediate", sources: [{ label: "Pakistan Code — Constitution, Article 175 (2024 edition)", url: "https://pakistancode.gov.pk/pdffiles/administrator9d8e2ecc414c6d3371ac41114b61a2c4.pdf" }] },

  { q: "Which educational and social reformer is closely associated with the Aligarh Movement?", options: ["Sir Syed Ahmad Khan", "Maulana Muhammad Ali Jauhar", "Liaquat Ali Khan", "Chaudhry Rehmat Ali"], answer: 0, why: "Sir Syed Ahmad Khan promoted modern education and educational advancement among Muslims; his work is closely associated with the Aligarh Movement.", topic: "Aligarh Movement", difficulty: "foundation", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "What was the main purpose of the Simla Deputation of 1906?", options: ["To request separate electorates and political safeguards for Muslims", "To announce the Cabinet Mission Plan", "To demand immediate partition in 1947", "To establish the United Nations"], answer: 0, why: "The Muslim deputation that met the Viceroy at Simla in October 1906 sought separate electorates and safeguards for Muslim political representation.", topic: "Simla Deputation", difficulty: "intermediate", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "In which city was the All-India Muslim League founded in December 1906?", options: ["Lahore", "Dhaka", "Aligarh", "Karachi"], answer: 1, why: "The All-India Muslim League was founded at Dhaka in December 1906, with Nawab Salimullah playing a leading role in organising the meeting.", topic: "All-India Muslim League", difficulty: "foundation", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }, { label: "National Assembly — Rare Documents and Parliamentary Archive", url: "https://na.gov.pk/en/content.php?id=109" }] },
  { q: "Which constitutional reform introduced separate electorates for Muslims in British India in 1909?", options: ["Morley–Minto Reforms", "Government of India Act 1935", "Indian Independence Act 1947", "Montagu–Chelmsford Reforms of 1919"], answer: 0, why: "The Indian Councils Act 1909, commonly called the Morley–Minto Reforms, provided separate electorates for Muslims.", topic: "Constitutional developments", difficulty: "intermediate", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "The Lucknow Pact of 1916 was an agreement between which two political organisations?", options: ["All-India Muslim League and Indian National Congress", "Muslim League and the United Nations", "Indian National Congress and the British Parliament", "Muslim League and the Simon Commission"], answer: 0, why: "The Lucknow Pact was an agreement reached by the All-India Muslim League and Indian National Congress at their 1916 Lucknow sessions.", topic: "Lucknow Pact", difficulty: "foundation", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "Who were the two prominent leaders popularly known as the Ali Brothers during the Khilafat Movement?", options: ["Muhammad Ali and Shaukat Ali", "Liaquat Ali and Khawaja Nazimuddin", "Sir Syed Ahmad Khan and Ameer Ali", "Zafar Ali Khan and Maulana Azad"], answer: 0, why: "Maulana Muhammad Ali and Maulana Shaukat Ali were the prominent leaders known as the Ali Brothers in the Khilafat Movement.", topic: "Khilafat Movement", difficulty: "foundation", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "What was the central constitutional concern addressed in Jinnah's Fourteen Points of 1929?", options: ["Safeguards for Muslim political rights within a constitutional arrangement", "The creation of the United Nations", "The division of Germany after the Second World War", "The establishment of the first Pakistani Constitution"], answer: 0, why: "Jinnah's Fourteen Points set out constitutional safeguards and political demands, including federal arrangements and protection of Muslim representation and rights.", topic: "Jinnah's Fourteen Points", difficulty: "intermediate", sources: [{ label: "National Assembly Library — Rare Documents", url: "https://na.gov.pk/en/content.php?id=109" }] },
  { q: "At which annual session did Allama Muhammad Iqbal deliver his famous presidential address proposing the reorganisation of Muslim-majority areas in north-western India?", options: ["Allahabad session of 1930", "Lahore session of 1940", "Dhaka session of 1906", "Lucknow session of 1916"], answer: 0, why: "Allama Iqbal delivered his famous Allahabad Address at the All-India Muslim League session in December 1930.", topic: "Allahabad Address", difficulty: "intermediate", sources: [{ label: "National Assembly Library — Rare Documents", url: "https://na.gov.pk/en/content.php?id=109" }] },
  { q: "Which Act provided the constitutional framework for provincial autonomy and the proposed federation in British India before independence?", options: ["Government of India Act 1935", "Indian Independence Act 1947", "Indian Councils Act 1909", "Objectives Resolution 1949"], answer: 0, why: "The Government of India Act 1935 introduced provincial autonomy and provided for a proposed all-India federation, although that federation did not come into operation.", topic: "Government of India Act 1935", difficulty: "intermediate", sources: [{ label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }] },
  { q: "What political development followed the provincial elections of 1937 and contributed to the Muslim League's later mobilisation?", options: ["Debates over Congress ministries and Muslim political safeguards", "The immediate transfer of power to Pakistan", "The adoption of the 1973 Constitution", "The formation of the United Nations"], answer: 0, why: "The period of Congress ministries from 1937 to 1939 became a major political issue in Muslim League mobilisation and its arguments about Muslim political safeguards.", topic: "Provincial elections 1937", difficulty: "advanced", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }, { label: "National Assembly Gazette — Chronology", url: "https://www.na.gov.pk/uploads/documents/1393237355_142.pdf" }] },
  { q: "At which city and park was the Lahore Resolution adopted in March 1940?", options: ["Minto Park, Lahore", "Jinnah Park, Karachi", "Company Bagh, Dhaka", "Shalimar Gardens, Lahore"], answer: 0, why: "The Lahore Resolution was adopted at the All-India Muslim League's historic Lahore session at Minto Park in March 1940.", topic: "Lahore Resolution", difficulty: "foundation", sources: [{ label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }, { label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "Who led the British mission that brought constitutional proposals to India in 1942, commonly known as the Cripps Mission?", options: ["Sir Stafford Cripps", "Lord Mountbatten", "Lord Wavell", "Clement Attlee"], answer: 0, why: "Sir Stafford Cripps led the 1942 mission that presented proposals concerning India's constitutional future after the Second World War.", topic: "Cripps Mission", difficulty: "intermediate", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "What was the principal purpose of the Cabinet Mission that arrived in India in 1946?", options: ["To propose a constitutional framework and transfer-of-power arrangement", "To establish the Muslim League in Dhaka", "To introduce separate electorates in 1909", "To adopt Pakistan's 1973 Constitution"], answer: 0, why: "The Cabinet Mission of 1946 sought an agreed constitutional framework and arrangements for the transfer of power from British rule.", topic: "Cabinet Mission 1946", difficulty: "intermediate", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }, { label: "National Assembly Gazette — Chronology", url: "https://www.na.gov.pk/uploads/documents/1393237355_142.pdf" }] },
  { q: "On what date was the British government's 1947 Partition Plan, commonly called the 3 June Plan, announced?", options: ["3 June 1947", "14 August 1947", "23 March 1940", "10 August 1947"], answer: 0, why: "The Partition Plan for the transfer of power was announced on 3 June 1947 by the last Viceroy, Lord Mountbatten.", topic: "3 June Plan", difficulty: "foundation", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }, { label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }] },
  { q: "When did the first session of Pakistan's first Constituent Assembly take place in Karachi?", options: ["10 August 1947", "11 August 1947", "14 August 1947", "23 March 1940"], answer: 0, why: "The first session of Pakistan's first Constituent Assembly was held on 10 August 1947 at the Sindh Assembly Building in Karachi.", topic: "First Constituent Assembly", difficulty: "intermediate", sources: [{ label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }] },


  { q: "Who chaired the committee that prepared the Nehru Report of 1928?", options: ["Motilal Nehru", "Jawaharlal Nehru", "Muhammad Ali Jinnah", "Tej Bahadur Sapru"], answer: 0, why: "The All-Parties Conference committee that produced the 1928 Nehru Report was chaired by Motilal Nehru.", topic: "Nehru Report", difficulty: "intermediate", sources: [{ label: "National Institute of Historical and Cultural Research — Aspects of Pakistan Movement", url: "https://nihcr.edu.pk/Downloads/PDF%20Books/Aspects%20of%20Pakistan%20Movement.pdf" }] },
  { q: "How many Round Table Conferences on India's constitutional future were held in London between 1930 and 1932?", options: ["One", "Two", "Three", "Four"], answer: 2, why: "Three Round Table Conferences were convened in London during 1930–1932 to discuss India's constitutional future.", topic: "Round Table Conferences", difficulty: "foundation", sources: [{ label: "High Commission of Pakistan — History", url: "https://pakhcnewdelhi.org.pk/history/" }] },
  { q: "Which major political leader represented the Indian National Congress at the Second Round Table Conference in 1931?", options: ["Mahatma Gandhi", "Motilal Nehru", "Subhas Chandra Bose", "Sardar Patel"], answer: 0, why: "Mahatma Gandhi attended the Second Round Table Conference in London in 1931 as the Congress representative.", topic: "Round Table Conferences", difficulty: "intermediate", sources: [{ label: "National Assembly of Pakistan Gazette — Jinnah chronology", url: "https://na.gov.pk/uploads/documents/1393237355_142.pdf" }] },
  { q: "Which political organisation reorganised itself under Muhammad Ali Jinnah's leadership after his return to India in 1934?", options: ["All-India Muslim League", "Indian National Congress", "Unionist Party", "Justice Party"], answer: 0, why: "After returning to India in 1934, Jinnah worked to reunite and reorganise the All-India Muslim League.", topic: "Muslim League reorganisation", difficulty: "intermediate", sources: [{ label: "High Commission of Pakistan — History", url: "https://pakhcnewdelhi.org.pk/history/" }] },
  { q: "In the 1945–46 elections, how many Muslim seats in the Central Legislature did the All-India Muslim League win, according to the Embassy of Pakistan's historical account?", options: ["15", "20", "25", "All 30"], answer: 3, why: "The Embassy of Pakistan's historical account states that the Muslim League won all thirty Muslim seats in the Central Legislature.", topic: "Elections 1945–46", difficulty: "advanced", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "Where did the All-India Muslim League hold its convention of newly elected central and provincial legislators on 8–9 April 1946?", options: ["Delhi", "Lahore", "Karachi", "Dhaka"], answer: 0, why: "The Muslim League called the convention of its newly elected central and provincial legislators in Delhi on 8–9 April 1946.", topic: "Delhi Convention 1946", difficulty: "intermediate", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "In which month and year was the Interim Government formed in British India before independence?", options: ["October 1946", "January 1945", "March 1947", "August 1947"], answer: 0, why: "The Embassy of Pakistan's historical account records the formation of the Interim Government in October 1946.", topic: "Interim Government 1946", difficulty: "intermediate", sources: [{ label: "Embassy of Pakistan — About Pakistan", url: "https://pakemb.de/about-pakistan/" }] },
  { q: "On what date did the British Parliament pass the Indian Independence Act 1947?", options: ["3 June 1947", "18 July 1947", "10 August 1947", "14 August 1947"], answer: 1, why: "The Indian Independence Act received passage in the British Parliament on 18 July 1947.", topic: "Indian Independence Act", difficulty: "foundation", sources: [{ label: "Senate of Pakistan — Manual, Constitutional History chronology", url: "https://www.senate.gov.pk/uploads/documents/Senate-Manual.pdf" }] },
  { q: "On 11 August 1947, what office did Muhammad Ali Jinnah assume by unanimous election in Pakistan's first Constituent Assembly?", options: ["President of the Constituent Assembly", "First Prime Minister", "Chief Justice", "Governor of Sindh"], answer: 0, why: "The National Assembly's parliamentary history records that Jinnah was unanimously elected President of the Constituent Assembly on 11 August 1947.", topic: "First Constituent Assembly", difficulty: "intermediate", sources: [{ label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }] },
  { q: "Which important national symbol was formally approved by Pakistan's first Constituent Assembly on 11 August 1947?", options: ["The National Flag", "The national anthem", "The national currency design", "The first Constitution"], answer: 0, why: "The National Assembly's parliamentary history records formal approval of the National Flag on 11 August 1947.", topic: "Early state formation", difficulty: "foundation", sources: [{ label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }] },
  { q: "What special committee did Pakistan's first Constituent Assembly appoint on 12 August 1947?", options: ["Committee on Fundamental Rights of Citizens and Minorities", "Committee on Provincial Boundaries", "Committee on National Defence", "Committee on Industrial Planning"], answer: 0, why: "The Assembly appointed the Committee on Fundamental Rights of Citizens and Minorities to advise on rights and related legislation.", topic: "Early state institutions", difficulty: "advanced", sources: [{ label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }] },
  { q: "Who was sworn in as Pakistan's first Governor-General on 15 August 1947?", options: ["Muhammad Ali Jinnah", "Liaquat Ali Khan", "Khawaja Nazimuddin", "Ghulam Muhammad"], answer: 0, why: "The National Assembly's parliamentary history records that Muhammad Ali Jinnah took oath as Pakistan's first Governor-General on 15 August 1947.", topic: "Early state leadership", difficulty: "foundation", sources: [{ label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }] },
  { q: "Who introduced the Objectives Resolution in Pakistan's first Constituent Assembly on 7 March 1949?", options: ["Liaquat Ali Khan", "Muhammad Ali Jinnah", "Khawaja Nazimuddin", "Muhammad Ali Bogra"], answer: 0, why: "The National Assembly's parliamentary history records that Prime Minister Liaquat Ali Khan introduced the Objectives Resolution on 7 March 1949; it was adopted on 12 March 1949.", topic: "Objectives Resolution", difficulty: "intermediate", sources: [{ label: "National Assembly — Parliamentary History", url: "https://na.gov.pk/en/content.php?id=75" }] },

  { q: "Which institution is responsible for compiling and disseminating Pakistan's official GDP and national accounts data?", options: ["State Bank of Pakistan", "Pakistan Bureau of Statistics", "Federal Board of Revenue", "Securities and Exchange Commission"], answer: 1, why: "The Pakistan Bureau of Statistics compiles and disseminates GDP and related national accounts data.", topic: "Pakistan national accounts", difficulty: "foundation", sources: [{ label: "Pakistan Bureau of Statistics — National Accounts", url: "https://www.pbs.gov.pk/docs/national-accounts/" }] },
  { q: "Which institution is Pakistan's central bank?", options: ["National Bank of Pakistan", "Pakistan Bureau of Statistics", "State Bank of Pakistan", "Federal Board of Revenue"], answer: 2, why: "The State Bank of Pakistan is established as the country's central bank under the SBP Act 1956.", topic: "Financial institutions", difficulty: "foundation", sources: [{ label: "State Bank of Pakistan — About SBP", url: "https://www.sbp.org.pk/about-sbp" }] },
  { q: "Which institution formulates and implements monetary policy in Pakistan?", options: ["State Bank of Pakistan", "Pakistan Bureau of Statistics", "National Assembly Secretariat", "Election Commission of Pakistan"], answer: 0, why: "The State Bank of Pakistan is mandated to formulate and implement monetary policy; its Monetary Policy Committee decides the policy stance.", topic: "Monetary policy", difficulty: "foundation", sources: [{ label: "State Bank of Pakistan — Monetary Policy", url: "https://www.sbp.org.pk/our-operations/monetary-policy" }] },
  { q: "What does Gross Domestic Product (GDP) measure?", options: ["Only a country's exports", "The value of final goods and services produced within a country in a period", "Only government tax revenue", "The number of people employed"], answer: 1, why: "GDP measures the market value of final goods and services produced within an economy over a specified period.", topic: "Macroeconomic indicators", difficulty: "foundation", sources: [{ label: "Pakistan Bureau of Statistics — National Accounts", url: "https://www.pbs.gov.pk/docs/national-accounts/" }] },
  { q: "What does the Consumer Price Index (CPI) primarily track?", options: ["Changes in prices paid by consumers for a basket of goods and services", "The number of new companies", "Government foreign reserves", "The total area under crops"], answer: 0, why: "CPI tracks changes over time in the prices of a representative basket of consumer goods and services and is commonly used to measure consumer inflation.", topic: "Inflation and CPI", difficulty: "intermediate", sources: [{ label: "Pakistan Bureau of Statistics — Price Statistics", url: "https://www.pbs.gov.pk/price-statistics/" }] },
  { q: "Which statement best describes a fiscal deficit?", options: ["Exports exceed imports", "Government expenditure exceeds government revenue over a period", "Household savings exceed household spending", "The central bank increases currency reserves"], answer: 1, why: "A fiscal deficit occurs when government spending is greater than its revenue during a specified period; borrowing may finance the gap.", topic: "Public finance", difficulty: "intermediate", sources: [{ label: "Ministry of Finance — Pakistan Economic Survey", url: "https://www.finance.gov.pk/survey_2025.html" }] },
  { q: "Which ministry publishes the annual Pakistan Economic Survey?", options: ["Ministry of Finance", "Ministry of Foreign Affairs", "Ministry of Defence", "Ministry of National Health Services"], answer: 0, why: "The Pakistan Economic Survey is the Ministry of Finance's annual flagship review of economic performance and sectoral developments.", topic: "Pakistan Economic Survey", difficulty: "foundation", sources: [{ label: "Ministry of Finance — Pakistan Economic Survey", url: "https://www.finance.gov.pk/survey_2025.html" }] },
  { q: "Which institution administers federal taxes in Pakistan?", options: ["Federal Board of Revenue", "Pakistan Meteorological Department", "Pakistan Bureau of Statistics", "State Bank of Pakistan"], answer: 0, why: "The Federal Board of Revenue is the federal tax administration body responsible for administering federal taxes.", topic: "Tax administration", difficulty: "foundation", sources: [{ label: "Federal Board of Revenue", url: "https://www.fbr.gov.pk/" }] },
  { q: "A trade balance is commonly calculated as the value of:", options: ["Exports minus imports of goods", "Taxes minus public spending", "Savings minus investment", "Foreign reserves plus remittances"], answer: 0, why: "The merchandise trade balance compares the value of goods exported with the value of goods imported over a period.", topic: "Trade and payments", difficulty: "intermediate", sources: [{ label: "Ministry of Finance — Pakistan Economic Survey, Trade and Payments", url: "https://www.finance.gov.pk/survey_2025.html" }] },
  { q: "In economic statistics, remittances usually refer to:", options: ["Money sent by people working or living abroad to recipients in another country", "Taxes collected at ports", "Loans issued only to large companies", "Payments for imported machinery by the government"], answer: 0, why: "Workers' remittances are transfers of money by people living or working abroad to households or other recipients in their home country.", topic: "Remittances", difficulty: "intermediate", sources: [{ label: "State Bank of Pakistan — Annual Report", url: "https://www.sbp.org.pk/our-operations/publications/state-of-pakistans-economy/508/annual-report-2024-2025-state-of-the-economy" }] },
  { q: "Which of the following is an example of a direct tax?", options: ["Personal income tax", "General sales tax on a purchase", "Customs duty on an imported item", "Excise duty on a product"], answer: 0, why: "Income tax is generally a direct tax because it is imposed directly on the income of a person or entity.", topic: "Taxation", difficulty: "intermediate", sources: [{ label: "Federal Board of Revenue", url: "https://www.fbr.gov.pk/" }] },
  { q: "Which six bodies are established as the principal organs of the United Nations under Article 7 of its Charter?", options: ["General Assembly, Security Council, ECOSOC, Trusteeship Council, ICJ and Secretariat", "General Assembly, NATO, IMF, World Bank, WTO and Secretariat", "Security Council, WHO, UNESCO, UNICEF, ILO and WTO", "General Assembly, European Council, African Union, ASEAN, OIC and Secretariat"], answer: 0, why: "Article 7 of the UN Charter establishes six principal organs: the General Assembly, Security Council, Economic and Social Council, Trusteeship Council, International Court of Justice and Secretariat.", topic: "United Nations structure", difficulty: "intermediate", sources: [{ label: "United Nations Charter — Chapter III, Article 7", url: "https://www.un.org/en/about-us/un-charter/chapter-3" }] },
  { q: "Which United Nations organ is the main deliberative, policymaking and representative body in which all Member States are represented?", options: ["Security Council", "General Assembly", "International Court of Justice", "Secretariat"], answer: 1, why: "The General Assembly is the UN's main deliberative, policymaking and representative organ and provides a forum for all Member States.", topic: "United Nations institutions", difficulty: "foundation", sources: [{ label: "United Nations — Main Bodies", url: "https://www.un.org/en/about-us/main-bodies" }] },
  { q: "Under the UN Charter, which body has primary responsibility for maintaining international peace and security?", options: ["Economic and Social Council", "General Assembly", "Security Council", "International Court of Justice"], answer: 2, why: "The UN Charter assigns the Security Council primary responsibility for maintaining international peace and security.", topic: "United Nations institutions", difficulty: "foundation", sources: [{ label: "United Nations — Main Bodies", url: "https://www.un.org/en/about-us/main-bodies" }] },
  { q: "What is the status of the International Court of Justice within the United Nations system?", options: ["The principal judicial organ of the United Nations", "The UN's central bank", "The body that manages international trade tariffs", "A specialised public-health agency"], answer: 0, why: "Article 92 of the UN Charter identifies the International Court of Justice as the principal judicial organ of the United Nations.", topic: "International law", difficulty: "intermediate", sources: [{ label: "United Nations Charter — Article 92", url: "https://www.un.org/en/about-us/un-charter/full-text" }] },
  { q: "Which objective is central to the work of the International Monetary Fund (IMF)?", options: ["Promoting international monetary cooperation and financial stability", "Administering international criminal trials", "Operating the world's seaports", "Setting national school curricula"], answer: 0, why: "The IMF works to promote monetary cooperation, financial stability, international trade and sustainable economic growth.", topic: "International financial institutions", difficulty: "intermediate", sources: [{ label: "International Monetary Fund — About the IMF", url: "https://www.imf.org/en/About" }] },
  { q: "Which description best matches the role of the World Bank Group?", options: ["Supporting development and poverty reduction through financing, knowledge and expertise", "Conducting elections in every member country", "Regulating all international shipping routes", "Serving as the judicial branch of the United Nations"], answer: 0, why: "The World Bank Group supports development and poverty reduction through financing, knowledge and expertise for countries.", topic: "International financial institutions", difficulty: "intermediate", sources: [{ label: "World Bank Group — Who We Are", url: "https://www.worldbank.org/en/who-we-are" }] },
  { q: "What is the primary institutional focus of the World Trade Organization (WTO)?", options: ["Rules and negotiations governing international trade", "International criminal justice", "Global disease surveillance", "Military alliance planning"], answer: 0, why: "The WTO provides the framework for trade rules and negotiations and a system for addressing trade disputes among members.", topic: "International trade institutions", difficulty: "foundation", sources: [{ label: "World Trade Organization — What is the WTO?", url: "https://www.wto.org/english/thewto_e/whatis_e/whatis_e.htm" }] },
  { q: "How many members does the United Nations Security Council have, including permanent and elected members?", options: ["10", "12", "15", "20"], answer: 2, why: "The Security Council has 15 members: five permanent members and ten non-permanent members elected for fixed terms.", topic: "United Nations institutions", difficulty: "intermediate", sources: [{ label: "United Nations — Main Bodies", url: "https://www.un.org/en/about-us/main-bodies" }] },
  { q: "Which two bodies of water are connected by the Strait of Hormuz?", options: ["Persian Gulf and Gulf of Oman", "Red Sea and Mediterranean Sea", "Black Sea and Baltic Sea", "South China Sea and Java Sea"], answer: 0, why: "The Strait of Hormuz links the Persian Gulf with the Gulf of Oman and is a major maritime passage.", topic: "Strategic maritime geography", difficulty: "intermediate", sources: [{ label: "U.S. Energy Information Administration — World Oil Transit Chokepoints", url: "https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints" }] },
  { q: "The Strait of Malacca is a major sea passage linking the Indian Ocean region with which body of water?", options: ["South China Sea", "Mediterranean Sea", "Caribbean Sea", "Baltic Sea"], answer: 0, why: "The Strait of Malacca links the Andaman Sea and wider Indian Ocean region with the South China Sea, making it a key route between the Indian and Pacific oceans.", topic: "Strategic maritime geography", difficulty: "intermediate", sources: [{ label: "U.S. Energy Information Administration — World Oil Transit Chokepoints", url: "https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints" }] },
  { q: "The Bab el-Mandeb Strait connects the Red Sea with which gulf?", options: ["Gulf of Aden", "Gulf of Mexico", "Gulf of Finland", "Gulf of Bothnia"], answer: 0, why: "Bab el-Mandeb lies between the Horn of Africa and the Arabian Peninsula and connects the Red Sea with the Gulf of Aden.", topic: "Strategic maritime geography", difficulty: "intermediate", sources: [{ label: "U.S. Energy Information Administration — World Oil Transit Chokepoints", url: "https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints" }] },
  { q: "Which two seas are connected by the Suez Canal in Egypt?", options: ["Mediterranean Sea and Red Sea", "Arabian Sea and Black Sea", "Baltic Sea and North Sea", "Caribbean Sea and Pacific Ocean"], answer: 0, why: "The Suez Canal is an artificial waterway across Egypt connecting the Mediterranean Sea and the Red Sea.", topic: "Strategic maritime geography", difficulty: "foundation", sources: [{ label: "Suez Canal Authority — About the Suez Canal", url: "https://www.suezcanal.gov.eg/English/About/SuezCanal/Pages/AboutSuezCanal.aspx" }] },
  { q: "Which two oceans are linked by the Panama Canal?", options: ["Atlantic and Pacific", "Indian and Arctic", "Southern and Indian", "Arctic and Atlantic"], answer: 0, why: "The Panama Canal crosses the Isthmus of Panama and links the Atlantic and Pacific oceans.", topic: "Strategic maritime geography", difficulty: "foundation", sources: [{ label: "Panama Canal Authority — History and How It Works", url: "https://pancanal.com/en/history-of-the-panama-canal/" }] },
  { q: "On which date did Pakistan become a member of the United Nations?", options: ["14 August 1947", "30 September 1947", "23 March 1956", "11 September 1948"], answer: 1, why: "The United Nations records Pakistan's admission on 30 September 1947.", topic: "Pakistan and the United Nations", difficulty: "foundation", sources: [{ label: "United Nations — Member States", url: "https://www.un.org/en/about-us/member-states" }] },
  { q: "Which article of Pakistan's Constitution sets out guidelines for strengthening relations with Muslim countries and promoting international peace?", options: ["Article 19", "Article 25", "Article 40", "Article 63"], answer: 2, why: "Article 40 directs the state to strengthen fraternal relations among Muslim countries, support common interests and promote international peace and security.", topic: "Pakistan foreign policy", difficulty: "intermediate", sources: [{ label: "Ministry of Foreign Affairs — Foreign Policy", url: "https://mofa.gov.pk/foreign-policy" }] },
  { q: "Which principle is explicitly included in Pakistan's stated foreign-policy approach?", options: ["Interference in every state's domestic affairs", "Respect for sovereignty and territorial integrity", "Compulsory military alignment with every neighbour", "Rejection of peaceful dispute settlement"], answer: 1, why: "Pakistan's Ministry of Foreign Affairs lists respect for sovereignty and territorial integrity, non-interference and peaceful settlement among the norms guiding its foreign relations.", topic: "Pakistan foreign policy", difficulty: "intermediate", sources: [{ label: "Ministry of Foreign Affairs — Foreign Policy", url: "https://mofa.gov.pk/foreign-policy" }] },
  { q: "In which year did Pakistan and China establish diplomatic relations?", options: ["1947", "1951", "1965", "1972"], answer: 1, why: "Pakistan's Ministry of Foreign Affairs records the establishment of diplomatic relations with China on 21 May 1951.", topic: "Pakistan-China relations", difficulty: "foundation", sources: [{ label: "Ministry of Foreign Affairs — China", url: "https://www.mofa.gov.pk/china" }] },
  { q: "Which description best captures the stated purpose of the China-Pakistan Economic Corridor (CPEC)?", options: ["A regional connectivity framework involving infrastructure, transport and energy cooperation", "A military alliance treaty", "A currency union between South Asian states", "An international court for trade disputes"], answer: 0, why: "The official CPEC Secretariat describes CPEC as a framework for regional connectivity, including transport, energy, infrastructure and people-to-people links.", topic: "CPEC and regional connectivity", difficulty: "intermediate", sources: [{ label: "CPEC Secretariat — Introduction", url: "https://cpec.gov.pk/introduction/1" }] },
  { q: "Which Pakistani port is specifically addressed through a dedicated area of cooperation in the CPEC framework?", options: ["Port Qasim", "Karachi Port", "Gwadar Port", "Pasni Fish Harbour"], answer: 2, why: "Gwadar is a dedicated area of cooperation within CPEC, and official CPEC material describes port connectivity projects there.", topic: "CPEC and regional connectivity", difficulty: "intermediate", sources: [{ label: "CPEC Secretariat — Gwadar Eastbay Expressway", url: "https://cpec.gov.pk/project-details/32" }] },
  { q: "Which statement correctly describes SAARC's formal decision-making rule?", options: ["Simple majority voting", "Unanimity, with bilateral and contentious issues excluded from deliberations", "A permanent-member veto", "Decisions made only by the Secretariat"], answer: 1, why: "Article X of the SAARC Charter provides for unanimity and excludes bilateral and contentious issues from deliberations.", topic: "SAARC and regional diplomacy", difficulty: "advanced", sources: [{ label: "SAARC Charter — Article X", url: "https://www.saarc-sec.org/index.php/resources/agreements-conventions/46-saarc-charter-provisional-rules-of-procedure/file" }] },
  { q: "What is the central purpose of the Organisation of Islamic Cooperation (OIC) according to its Charter?", options: ["To establish a single global currency", "To strengthen solidarity and coordinate cooperation among member states", "To administer the United Nations Security Council", "To regulate international civil aviation"], answer: 1, why: "The OIC Charter identifies solidarity, cooperation and safeguarding common interests among member states as core objectives.", topic: "OIC and multilateral diplomacy", difficulty: "intermediate", sources: [{ label: "OIC Charter — Objectives and Principles", url: "https://www.oic-oci.org/upload/documents/charter/en/oic_charter_2018_en.pdf" }] },
  { q: "What is the main economic role of agriculture in a country such as Pakistan?", options: ["Only producing export crops", "Supporting food supply, livelihoods and links with other industries", "Replacing all manufacturing activity", "Setting the national policy interest rate"], answer: 1, why: "Agriculture supports food security and rural livelihoods and supplies inputs to industries such as food processing and textiles.", topic: "Agriculture and economy", difficulty: "foundation", sources: [{ label: "Ministry of Finance — Pakistan Economic Survey, Agriculture", url: "https://www.finance.gov.pk/survey_2025.html" }] },
];

export const ENGLISH: Mcq[] = [
  { q: "Choose the correct sentence.", options: ["She go to school.", "She goes to school.", "She going to school.", "She gone to school."], answer: 1, why: "The singular subject 'she' takes 'goes' in the simple present." , topic: "Subject-verb agreement", difficulty: "foundation" },
  { q: "Choose the correct article: He is ___ honest person.", options: ["a", "an", "the", "no article"], answer: 1, why: "The word 'honest' begins with a vowel sound, so 'an' is used." , topic: "Articles", difficulty: "foundation" },
  { q: "Choose the correct past tense: They ___ the museum yesterday.", options: ["visit", "visits", "visited", "visiting"], answer: 2, why: "'Yesterday' indicates the simple past tense." , topic: "Past tense", difficulty: "foundation" },
  { q: "Choose the synonym of 'concise'.", options: ["Brief", "Confusing", "Lengthy", "Unrelated"], answer: 0, why: "Concise means brief and clear." , topic: "Synonyms", difficulty: "foundation" },
  { q: "Choose the antonym of 'scarce'.", options: ["Rare", "Limited", "Abundant", "Insufficient"], answer: 2, why: "Abundant means plentiful, the opposite of scarce." , topic: "Antonyms", difficulty: "foundation" },
  { q: "Select the suitable preposition: The briefing starts ___ noon.", options: ["in", "on", "at", "by"], answer: 2, why: "Use 'at' with a specific clock time." , topic: "Prepositions", difficulty: "foundation" },
  { q: "Choose the correct verb: Each of the students ___ a notebook.", options: ["have", "has", "are having", "were"], answer: 1, why: "'Each' is grammatically singular and takes 'has'." , topic: "Subject-verb agreement", difficulty: "intermediate" },
  { q: "What is the plural of 'analysis'?", options: ["Analysises", "Analysises'", "Analyses", "Analysis"], answer: 2, why: "The plural form is 'analyses'." , topic: "Plural forms", difficulty: "intermediate" },
  { q: "Choose the correctly punctuated sentence.", options: ["Lets eat, students.", "Let's eat students.", "Let's eat, students.", "Lets' eat students."], answer: 2, why: "The apostrophe in 'Let's' and the comma of direct address are both needed." , topic: "Punctuation", difficulty: "intermediate" },
  { q: "Choose the best meaning of 'reluctant'.", options: ["Unwilling or hesitant", "Very excited", "Completely certain", "Extremely fast"], answer: 0, why: "Reluctant means unwilling or hesitant." , topic: "Vocabulary", difficulty: "foundation" },
  { q: "Choose the correct passive form: The team completed the project.", options: ["The project completed the team.", "The project was completed by the team.", "The project is complete the team.", "The team was completed."], answer: 1, why: "The object becomes the subject; use 'was completed'." , topic: "Active and passive voice", difficulty: "foundation" },
  { q: "Select the sentence where a semicolon joins two complete independent clauses.", options: ["I was tired; I finished the report.", "I; was tired I finished.", "I was; tired the report.", "I was tired I; finished the report."], answer: 0, why: "A semicolon can connect two closely related independent clauses." , topic: "Punctuation", difficulty: "intermediate" },
  { q: "Choose the correct comparative form of 'good'.", options: ["Gooder", "More good", "Better", "Best"], answer: 2, why: "'Better' is the comparative form of 'good'." , topic: "Comparison", difficulty: "intermediate" },
  { q: "In the sentence 'The river flows quietly', which word is the adverb?", options: ["River", "Flows", "Quietly", "The"], answer: 2, why: "'Quietly' describes how the river flows." , topic: "Adverbs", difficulty: "foundation" },
  { q: "Choose the correct reported speech: He said, 'I am ready.'", options: ["He said that he was ready.", "He said he is ready yesterday.", "He said that I am ready.", "He says he was ready."], answer: 0, why: "In reported speech with a past reporting verb, 'am' normally changes to 'was'." , topic: "Reported speech", difficulty: "foundation" },
  { q: "Choose the correct verb: Neither of the two answers ___ correct.", options: ["are","were","is","have"], answer: 2, why: "Neither is treated as singular in this sentence, so it takes 'is'.", topic: "Subject-verb agreement", difficulty: "intermediate" },
  { q: "Choose the correct conditional sentence.", options: ["If I had known, I would have called.","If I knew, I will have called.","If I have known, I would called.","If I had knew, I called."], answer: 0, why: "The third conditional uses 'if + past perfect' and 'would have + past participle'.", topic: "Conditionals", difficulty: "advanced" },
  { q: "Choose the correct completion: Despite ___ tired, she completed the assignment.", options: ["be","being","was","been"], answer: 1, why: "The preposition 'despite' is followed by a noun or gerund phrase; 'being tired' is correct.", topic: "Gerunds and prepositions", difficulty: "intermediate" },
  { q: "Which sentence uses the apostrophe correctly?", options: ["The students books are here.","The student's books are here. (one student)","The students's books are here.","The students book's are here."], answer: 1, why: "A singular possessive noun takes apostrophe + s: student's books.", topic: "Punctuation", difficulty: "foundation" },
  { q: "Choose the word closest in meaning to 'meticulous'.", options: ["Careless","Very careful and precise","Impatient","Uncertain"], answer: 1, why: "Meticulous means showing great attention to detail.", topic: "Vocabulary", difficulty: "intermediate" },
  { q: "Choose the antonym of 'expand'.", options: ["Enlarge","Extend","Contract","Increase"], answer: 2, why: "Contract means to become smaller, the opposite of expand.", topic: "Vocabulary", difficulty: "foundation" },
  { q: "Choose the correct reported speech: Sara said, 'I have finished my work.'", options: ["Sara said that she has finished her work.","Sara said that she had finished her work.","Sara says she finished my work.","Sara said that I had finished her work."], answer: 1, why: "With a past reporting verb, present perfect commonly shifts to past perfect in reported speech.", topic: "Reported speech", difficulty: "advanced" },
  { q: "Which sentence is grammatically correct?", options: ["Each student must bring their notebook are.","Each of the students have a notebook.","Every student must bring a notebook.","Every students must bring notebook."], answer: 2, why: "'Every student' is singular and the sentence uses a complete, correctly formed verb phrase.", topic: "Sentence structure", difficulty: "foundation" },
  {"q":"Choose the correct form: Neither the teacher nor the students ___ absent.","options":["was","were","is","has"],"answer":1,"why":"With neither...nor, the verb commonly agrees with the nearer subject; 'students' is plural.","topic":"Subject-verb agreement","difficulty":"intermediate"},
  {"q":"Choose the correct article: She studies at ___ university in Peshawar.","options":["a","an","the","no article"],"answer":0,"why":"University begins with a /juː/ consonant sound, so 'a' is correct.","topic":"Articles","difficulty":"foundation"},
  {"q":"Choose the correct preposition: He has lived here ___ 2020.","options":["for","since","during","from"],"answer":1,"why":"Use 'since' with the starting point of a period.","topic":"Prepositions","difficulty":"foundation"},
  {"q":"Choose the correct passive form: They are repairing the road.","options":["The road repaired them.","The road is being repaired.","The road has repair.","The road was being repair."],"answer":1,"why":"Present continuous passive uses am/is/are + being + past participle.","topic":"Active and passive voice","difficulty":"intermediate"},
  {"q":"Choose the correctly reported sentence: Ali said, 'I will attend the meeting.'","options":["Ali said that he would attend the meeting.","Ali said that I will attend the meeting.","Ali says he would attended the meeting.","Ali said he will attended the meeting."],"answer":0,"why":"In reported speech after a past reporting verb, 'will' commonly changes to 'would'.","topic":"Reported speech","difficulty":"intermediate"},
  {"q":"Choose the correct conditional: If water reaches 100°C at standard atmospheric pressure, it ___.","options":["boiled","will boiling","boils","would boiled"],"answer":2,"why":"A general scientific truth uses the zero conditional: if + present simple, present simple.","topic":"Conditionals","difficulty":"foundation"},
  {"q":"Identify the adjective: The careful student checked every answer.","options":["Student","Checked","Careful","Every"],"answer":2,"why":"'Careful' describes the noun 'student'.","topic":"Parts of speech","difficulty":"foundation"},
  {"q":"Choose the correct comparative: This route is ___ than the old one.","options":["short","shorter","shortest","more shorter"],"answer":1,"why":"The comparative form of the short adjective 'short' is 'shorter'.","topic":"Degrees of comparison","difficulty":"foundation"},
  {"q":"Which option has the comma correctly placed after an introductory phrase?","options":["After the lesson we, went home.","After the lesson, we went home.","After, the lesson we went home.","After the lesson we went, home."],"answer":1,"why":"An introductory phrase is followed by a comma.","topic":"Punctuation","difficulty":"foundation"},
  {"q":"Choose the word closest in meaning to 'diligent'.","options":["Careless","Hard-working","Uncertain","Impatient"],"answer":1,"why":"Diligent means showing steady and careful effort.","topic":"Vocabulary","difficulty":"foundation"},
  {"q":"Choose the antonym of 'temporary'.","options":["Brief","Short-lived","Permanent","Limited"],"answer":2,"why":"Permanent means lasting or intended to continue, the opposite of temporary.","topic":"Vocabulary","difficulty":"foundation"},
  {"q":"Choose the correct verb: The information ___ useful.","options":["are","were","is","have"],"answer":2,"why":"Information is an uncountable singular noun and takes a singular verb.","topic":"Subject-verb agreement","difficulty":"intermediate"},
  { q: "Choose the correct article: She waited for ___ hour before the office opened.", options: ["a","an","the","no article"], answer: 1, why: "The h in hour is silent, so the word begins with a vowel sound and takes an.", topic: "Articles", difficulty: "foundation" },
  { q: "Choose the correct preposition: The students were congratulated ___ their success.", options: ["for","on","at","with"], answer: 1, why: "The standard collocation is congratulate someone on an achievement.", topic: "Prepositions", difficulty: "foundation" },
  { q: "Choose the passive form: The committee approved the proposal.", options: ["The proposal approved the committee.","The proposal was approved by the committee.","The proposal is approving the committee.","The committee was approved by the proposal."], answer: 1, why: "The object becomes the subject; past simple passive uses was/were + past participle.", topic: "Active and passive voice", difficulty: "intermediate" },
  { q: "Choose the correct reported speech: He said, “I am preparing for the test.”", options: ["He said that he is preparing for the test.","He said that he was preparing for the test.","He said that I was preparing for the test.","He says that he had prepared for the test."], answer: 1, why: "With a past reporting verb, the present continuous commonly backshifts to past continuous.", topic: "Reported speech", difficulty: "intermediate" },
  { q: "Identify the adjective in: The careful student checked every answer.", options: ["student","checked","careful","every"], answer: 2, why: "Careful describes the noun student, so it is an adjective.", topic: "Parts of speech", difficulty: "foundation" },
  { q: "Which option places the introductory comma correctly?", options: ["After the lecture we, discussed the topic.","After the lecture, we discussed the topic.","After, the lecture we discussed the topic.","After the lecture we discussed, the topic."], answer: 1, why: "An introductory phrase is followed by a comma; no comma separates the verb from its object.", topic: "Punctuation", difficulty: "foundation" },
  { q: "Choose the correct comparative form: This explanation is ___ than the previous one.", options: ["clear","more clear","clearest","most clear"], answer: 1, why: "For the adjective clear, more clear is an accepted comparative form; the sentence compares two explanations.", topic: "Comparison", difficulty: "intermediate" },
  { q: "Choose the grammatically correct sentence.", options: ["Neither of the answers are correct.","Neither of the answers is correct.","Neither answers is correct.","Neither of answers are correct."], answer: 1, why: "Neither is treated as singular in standard formal usage here, so it takes is.", topic: "Subject-verb agreement", difficulty: "intermediate" },
  { q: "Choose the correct completion: If she ___ earlier, she would have caught the train.", options: ["left", "has left", "had left", "would leave"], answer: 2, why: "This is a third conditional: if + past perfect, would have + past participle.", topic: "Conditionals", difficulty: "advanced" },
  { q: "Choose the correct verb: Neither the manager nor the assistants ___ available yesterday.", options: ["was", "were", "is", "has been"], answer: 1, why: "With neither...nor, the verb commonly agrees with the nearer subject; assistants is plural, so were is used.", topic: "Subject-verb agreement", difficulty: "advanced" },

  {
    q: "Read the passage: A library extended its evening hours after students said daytime access was difficult. Visits increased, especially during examination weeks. Which conclusion is best supported?",
    options: ["The library removed all daytime services.", "The longer hours made the library more accessible to some students.", "Every student visited the library each evening.", "Examinations were held inside the library."],
    answer: 1,
    why: "The passage links extended evening access with increased visits; it does not support the broader claims in the other options.",
    topic: "Reading comprehension",
    difficulty: "foundation"
  },
  {
    q: "Read the passage: The school garden uses collected rainwater. During a dry month, volunteers watered young plants less often and added mulch to reduce evaporation. What was the main purpose of the mulch?",
    options: ["To increase evaporation", "To reduce moisture loss from the soil", "To replace the rainwater tank", "To stop plants receiving sunlight"],
    answer: 1,
    why: "The passage explicitly says mulch was added to reduce evaporation, helping soil retain moisture.",
    topic: "Reading comprehension",
    difficulty: "intermediate"
  },
  {
    q: "Choose the best corrected sentence: 'The list of required books are on the desk.'",
    options: ["The list of required books are on the desk.", "The list of required books is on the desk.", "The lists of required books is on the desk.", "The list of required books be on the desk."],
    answer: 1,
    why: "The subject is the singular noun 'list'; the intervening plural noun 'books' does not control the verb.",
    topic: "Sentence correction",
    difficulty: "intermediate"
  },
  {
    q: "Complete the sentence with the word that best fits the context: Although the route was longer, it was safer because it avoided the unstable bridge. The detour was therefore a ___ choice.",
    options: ["reckless", "prudent", "accidental", "irrelevant"],
    answer: 1,
    why: "Prudent means sensible and careful, which fits a decision made to avoid a safety risk.",
    topic: "Cloze and context vocabulary",
    difficulty: "intermediate"
  },
  {
    q: "Identify the part containing the grammatical error: 'Each of the players have received a schedule.'",
    options: ["Each of", "the players", "have received", "a schedule"],
    answer: 2,
    why: "'Each' is singular in this construction, so the verb should be 'has received'.",
    topic: "Error identification",
    difficulty: "intermediate"
  },
  {
    q: "Choose the conjunction that best completes the sentence: The team continued its work ___ the weather became difficult.",
    options: ["because", "although", "unless", "therefore"],
    answer: 1,
    why: "'Although' introduces a contrast between the difficult weather and the team's decision to continue.",
    topic: "Conjunctions",
    difficulty: "foundation"
  },
  {
    q: "Choose the sentence with the correct relative clause.",
    options: ["The student which won the debate thanked the team.", "The student who won the debate thanked the team.", "The student whom won the debate thanked the team.", "The student whose won the debate thanked the team."],
    answer: 1,
    why: "'Who' is the appropriate relative pronoun for a person acting as the subject of the clause.",
    topic: "Relative clauses",
    difficulty: "intermediate"
  },
  {
    q: "Which sentence places the modifier clearly?",
    options: ["Walking to the station, the rain began heavily.", "Walking to the station, Amina noticed the dark clouds.", "Amina noticed, walking to the station the dark clouds.", "The dark clouds walking to the station were noticed by Amina."],
    answer: 1,
    why: "The opening participial phrase correctly describes Amina, the subject of the main clause.",
    topic: "Modifiers",
    difficulty: "advanced"
  },
  {
    q: "Choose the correct tense: By the time the lecture began, the students ___ the reading assignment.",
    options: ["complete", "have completed", "had completed", "will complete"],
    answer: 2,
    why: "The reading was completed before another past event, so the past perfect is appropriate.",
    topic: "Tense and aspect",
    difficulty: "intermediate"
  },
  {
    q: "Select the standard formal construction for this contrast.",
    options: ["Despite of the delay, the meeting started on time.", "Despite the delay, the meeting started on time.", "Although the delay, the meeting started on time.", "In spite the delay, the meeting started on time."],
    answer: 1,
    why: "'Despite' is followed directly by a noun phrase; 'despite of' is not standard usage.",
    topic: "Mixed grammar application",
    difficulty: "advanced"
  },

{ q: "Choose the sentence with correct subject-verb agreement.", options: ["The list of items are on the desk.", "The list of items is on the desk.", "The list of items were on the desk.", "The list of items have been on the desk."], answer: 1, why: "The subject is the singular noun 'list'; the phrase 'of items' does not change its number, so 'is' is correct.", topic: "Sentence correction", difficulty: "foundation" },
  { q: "Choose the correct word: The committee has reached ___ decision.", options: ["their", "its", "they", "them"], answer: 1, why: "In standard formal usage, the collective noun committee is treated as singular here, so the possessive pronoun is 'its'.", topic: "Pronoun agreement", difficulty: "intermediate" },
  { q: "Choose the best completion: Had I known about the delay, I ___ earlier.", options: ["leave", "will leave", "would have left", "left"], answer: 2, why: "This is a third conditional structure: if the past condition had been known, the past result would have been different.", topic: "Conditionals", difficulty: "intermediate" },
  { q: "Which sentence uses a semicolon correctly?", options: ["I was tired; I finished the assignment.", "I was; tired I finished the assignment.", "I was tired,; I finished the assignment.", "I was tired; because I finished the assignment."], answer: 0, why: "A semicolon can join two closely related independent clauses.", topic: "Punctuation", difficulty: "intermediate" },
  { q: "Choose the closest meaning of 'concise'.", options: ["Unclear", "Brief and clear", "Very emotional", "Repeated"], answer: 1, why: "Concise writing expresses the necessary meaning in few, clear words.", topic: "Vocabulary", difficulty: "foundation" },
  { q: "Choose the correct reported form: He said, 'I am studying.'", options: ["He said that he is studying.", "He said that he was studying.", "He says that I was studying.", "He said that he has study."], answer: 1, why: "In standard backshifted reported speech, present continuous changes to past continuous when the reporting verb is in the past.", topic: "Reported speech", difficulty: "intermediate" },
  { q: "Identify the adverb: She answered the question carefully.", options: ["She", "Answered", "Question", "Carefully"], answer: 3, why: "'Carefully' modifies the verb 'answered' by explaining how she answered.", topic: "Parts of speech", difficulty: "foundation" },
  { q: "Choose the correct preposition: The meeting begins ___ 9 a.m.", options: ["in", "on", "at", "by"], answer: 2, why: "Use 'at' with a precise clock time: at 9 a.m.", topic: "Prepositions", difficulty: "foundation" },
  { q: "Which option correctly punctuates a direct address?", options: ["Lets eat, everyone.", "Let's eat everyone.", "Let's eat, everyone.", "Lets' eat everyone."], answer: 2, why: "The apostrophe marks the contraction 'let us', and the comma separates the person being addressed.", topic: "Punctuation", difficulty: "foundation" },
  { q: "Choose the word that best completes the sentence: The evidence was ___, so the panel accepted the explanation.", options: ["persuasive", "persuade", "persuasion", "persuasively"], answer: 0, why: "An adjective is needed after 'was'; 'persuasive' describes the evidence.", topic: "Vocabulary in context", difficulty: "intermediate" },
  { q: "Select the sentence with a correctly placed modifier.", options: ["Walking to school, the rain began.", "Walking to school, Amina noticed the rain.", "The rain, walking to school, began.", "Amina noticed, walking the rain, to school."], answer: 1, why: "The introductory phrase 'Walking to school' correctly describes Amina, the subject of the main clause.", topic: "Modifiers", difficulty: "advanced" },
  { q: "Choose the correct relative pronoun: The student ___ won the debate thanked the team.", options: ["which", "who", "where", "whose"], answer: 1, why: "'Who' refers to a person and functions as the subject of the relative clause.", topic: "Relative clauses", difficulty: "foundation" }

];

export const MATHS: Mcq[] = [
  { q: "What is 25% of 240?", options: ["40", "50", "60", "80"], answer: 2, why: "25% is one quarter; 240 ÷ 4 = 60." , topic: "Percentages", difficulty: "foundation" },
  { q: "What is the average of 12, 18 and 24?", options: ["16", "18", "20", "22"], answer: 1, why: "(12 + 18 + 24) ÷ 3 = 18." , topic: "Averages", difficulty: "foundation" },
  { q: "A vehicle travels 120 km in 2 hours. What is its average speed?", options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"], answer: 2, why: "Speed = distance ÷ time = 120 ÷ 2 = 60 km/h." , topic: "Speed, distance and time", difficulty: "foundation" },
  { q: "Simplify the ratio 12:18.", options: ["2:3", "3:2", "4:5", "6:8"], answer: 0, why: "Divide both terms by 6 to obtain 2:3." , topic: "Ratios", difficulty: "foundation" },
  { q: "If 5 notebooks cost 500 rupees, what is the cost of one notebook?", options: ["50", "75", "100", "125"], answer: 2, why: "500 ÷ 5 = 100 rupees." , topic: "Unitary method", difficulty: "foundation" },
  { q: "What is 15% of 200?", options: ["15", "20", "30", "45"], answer: 2, why: "0.15 × 200 = 30." , topic: "Percentages", difficulty: "foundation" },
  { q: "Solve: 3x + 5 = 20.", options: ["3", "5", "7", "15"], answer: 1, why: "Subtract 5 to get 3x = 15; divide by 3 to get x = 5." , topic: "Algebra", difficulty: "foundation" },
  { q: "What is the perimeter of a rectangle with length 8 cm and width 5 cm?", options: ["13 cm", "26 cm", "40 cm", "80 cm"], answer: 1, why: "Perimeter = 2 × (8 + 5) = 26 cm." , topic: "Geometry", difficulty: "foundation" },
  { q: "What is the area of a triangle with base 10 cm and height 6 cm?", options: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], answer: 1, why: "Area = ½ × base × height = 30 cm²." , topic: "Geometry", difficulty: "foundation" },
  { q: "Find the simple interest on 1,000 rupees at 5% per year for 2 years.", options: ["50", "75", "100", "150"], answer: 2, why: "Interest = 1,000 × 0.05 × 2 = 100 rupees." , topic: "Simple interest", difficulty: "intermediate" },
  { q: "A car travels 150 km in 3 hours. What is its average speed?", options: ["30 km/h", "40 km/h", "50 km/h", "60 km/h"], answer: 2, why: "150 ÷ 3 = 50 km/h." , topic: "Speed, distance and time", difficulty: "foundation" },
  { q: "What is 3/4 expressed as a percentage?", options: ["25%", "50%", "75%", "80%"], answer: 2, why: "3 ÷ 4 = 0.75, which is 75%." , topic: "Fractions and percentages", difficulty: "foundation" },
  { q: "Two angles of a triangle are 50° and 60°. What is the third angle?", options: ["60°", "70°", "80°", "90°"], answer: 1, why: "Angles in a triangle total 180°; 180 − 110 = 70°." , topic: "Geometry", difficulty: "foundation" },
  { q: "What is the least common multiple of 4 and 6?", options: ["8", "10", "12", "24"], answer: 2, why: "12 is the smallest positive number divisible by both 4 and 6." , topic: "LCM and divisibility", difficulty: "foundation" },
  { q: "A value increases from 80 to 100. What is the percentage increase?", options: ["20%", "25%", "30%", "40%"], answer: 1, why: "The increase is 20; 20 ÷ 80 × 100 = 25%." , topic: "Percentages", difficulty: "intermediate" },
  { q: "A number is increased by 20% and becomes 180. What was the original number?", options: ["140","150","160","165"], answer: 1, why: "If x × 1.20 = 180, then x = 180 ÷ 1.20 = 150.", topic: "Percentages", difficulty: "intermediate" },
  { q: "A class has 18 boys and 12 girls. What fraction of the class are girls?", options: ["2/5","3/5","1/3","2/3"], answer: 0, why: "There are 30 learners; 12/30 simplifies to 2/5.", topic: "Fractions and ratios", difficulty: "foundation" },
  { q: "If 6 workers complete a task in 8 days at the same rate, how many worker-days does the task require?", options: ["14","24","48","56"], answer: 2, why: "Total work at a constant rate is 6 × 8 = 48 worker-days.", topic: "Rates", difficulty: "intermediate" },
  { q: "Solve: 2(x − 3) = 14.", options: ["4","7","10","11"], answer: 2, why: "Divide both sides by 2: x − 3 = 7. Add 3 to both sides: x = 10.", topic: "Algebra", difficulty: "foundation" },
  { q: "A shop reduces an 800-rupee item by 15%. What is the sale price?", options: ["660 rupees","680 rupees","700 rupees","720 rupees"], answer: 1, why: "15% of 800 is 120. Subtract the discount: 800 − 120 = 680 rupees.", topic: "Percentages", difficulty: "foundation" },
  { q: "What is the median of 3, 7, 8, 12 and 20?", options: ["7","8","10","12"], answer: 1, why: "The median is the middle value in the ordered list, which is 8.", topic: "Statistics", difficulty: "foundation" },
  { q: "A train covers 210 km in 3.5 hours. What is its average speed?", options: ["50 km/h","55 km/h","60 km/h","65 km/h"], answer: 2, why: "Average speed = distance ÷ time = 210 ÷ 3.5 = 60 km/h.", topic: "Speed, distance and time", difficulty: "intermediate" },
  { q: "The angles of a quadrilateral add up to:", options: ["180°","270°","360°","540°"], answer: 2, why: "The interior angles of any simple quadrilateral total 360°.", topic: "Geometry", difficulty: "foundation" },
  {"q":"A value of 360 is reduced by 15%. What is the new value?","options":["294","300","306","315"],"answer":2,"why":"15% of 360 is 54; 360 − 54 = 306.","topic":"Percentages","difficulty":"foundation"},
  {"q":"Simplify 3/5 + 1/10.","options":["4/15","7/10","2/5","3/10"],"answer":1,"why":"Convert 3/5 to 6/10; 6/10 + 1/10 = 7/10.","topic":"Fractions","difficulty":"foundation"},
  {"q":"If 8 pens cost 240 rupees, how much do 5 pens cost at the same rate?","options":["120 rupees","140 rupees","150 rupees","160 rupees"],"answer":2,"why":"One pen costs 240 ÷ 8 = 30 rupees; five cost 5 × 30 = 150.","topic":"Unitary method","difficulty":"foundation"},
  {"q":"Solve: 5x − 7 = 28.","options":["5","6","7","8"],"answer":2,"why":"Add 7: 5x = 35. Divide by 5: x = 7.","topic":"Algebra","difficulty":"foundation"},
  {"q":"A car travels 90 km in 1.5 hours. What is its average speed?","options":["45 km/h","50 km/h","60 km/h","75 km/h"],"answer":2,"why":"Average speed = distance ÷ time = 90 ÷ 1.5 = 60 km/h.","topic":"Speed, distance and time","difficulty":"intermediate"},
  {"q":"The ratio of red to blue balls is 3:5. If there are 40 balls in total, how many are blue?","options":["15","20","25","30"],"answer":2,"why":"There are 8 equal parts; each part is 40 ÷ 8 = 5. Blue balls = 5 × 5 = 25.","topic":"Ratios","difficulty":"intermediate"},
  {"q":"Find the area of a rectangle 12 cm long and 7 cm wide.","options":["19 cm²","38 cm²","84 cm²","96 cm²"],"answer":2,"why":"Area = length × width = 12 × 7 = 84 cm².","topic":"Geometry","difficulty":"foundation"},
  {"q":"What is the mean of 6, 8, 10 and 16?","options":["9","10","11","12"],"answer":1,"why":"Mean = (6 + 8 + 10 + 16) ÷ 4 = 40 ÷ 4 = 10.","topic":"Statistics","difficulty":"foundation"},
  {"q":"A sum of 2,000 rupees earns simple interest at 4% per year for 3 years. Find the interest.","options":["160 rupees","200 rupees","240 rupees","280 rupees"],"answer":2,"why":"SI = P × R × T ÷ 100 = 2000 × 4 × 3 ÷ 100 = 240 rupees.","topic":"Simple interest","difficulty":"intermediate"},
  {"q":"If 12 workers complete a job in 5 days at the same rate, how many days would 6 workers take?","options":["2.5 days","5 days","10 days","12 days"],"answer":2,"why":"The work is 12 × 5 = 60 worker-days; 60 ÷ 6 = 10 days.","topic":"Work and time","difficulty":"intermediate"},
  {"q":"A right-angled triangle has perpendicular sides of 6 cm and 8 cm. Find its hypotenuse.","options":["9 cm","10 cm","12 cm","14 cm"],"answer":1,"why":"By Pythagoras, c² = 6² + 8² = 100, so c = 10 cm.","topic":"Geometry","difficulty":"intermediate"},
  {"q":"A number divided by 4 gives 9 remainder 2. What is the number?","options":["34","36","38","42"],"answer":2,"why":"Dividend = divisor × quotient + remainder = 4 × 9 + 2 = 38.","topic":"Arithmetic","difficulty":"foundation"},
  { q: "A book marked at Rs. 800 is sold at a 15% discount. What is the sale price?", options: ["Rs. 660","Rs. 680","Rs. 700","Rs. 720"], answer: 1, why: "15% of 800 is 120; 800 − 120 = Rs. 680.", topic: "Percentages", difficulty: "foundation" },
  { q: "A sum of Rs. 2,400 is shared in the ratio 5:7. What is the larger share?", options: ["Rs. 1,000","Rs. 1,200","Rs. 1,400","Rs. 1,600"], answer: 2, why: "There are 12 parts. One part is 2,400 ÷ 12 = 200; the larger share is 7 × 200 = 1,400.", topic: "Ratios", difficulty: "foundation" },
  { q: "Find the simple interest on Rs. 5,000 at 6% per year for 2 years.", options: ["Rs. 500","Rs. 600","Rs. 650","Rs. 700"], answer: 1, why: "SI = P × R × T ÷ 100 = 5,000 × 6 × 2 ÷ 100 = Rs. 600.", topic: "Simple interest", difficulty: "foundation" },
  { q: "A can complete a task in 6 days and B in 3 days. Working together at constant rates, how many days will they take?", options: ["1 day","2 days","3 days","4 days"], answer: 1, why: "Their combined daily rate is 1/6 + 1/3 = 1/2 of the task, so the task takes 2 days.", topic: "Work and time", difficulty: "intermediate" },
  { q: "Solve for x: 3(x − 2) = 18.", options: ["4","6","8","10"], answer: 2, why: "Divide by 3 to get x − 2 = 6; therefore x = 8.", topic: "Algebra", difficulty: "foundation" },
  { q: "A bag contains 3 red and 5 blue counters. What is the probability of selecting a red counter at random?", options: ["3/5","5/8","3/8","1/3"], answer: 2, why: "There are 8 counters in total and 3 are red, so the probability is 3/8.", topic: "Probability", difficulty: "intermediate" },
  { q: "The perimeter of a rectangle is 34 cm and its length is 10 cm. What is its width?", options: ["5 cm","7 cm","12 cm","14 cm"], answer: 1, why: "2(L + W) = 34, so L + W = 17; W = 17 − 10 = 7 cm.", topic: "Geometry", difficulty: "intermediate" },
  { q: "The mean of five values is 12. What is their total?", options: ["48","50","60","72"], answer: 2, why: "Mean = total ÷ count, so total = 12 × 5 = 60.", topic: "Statistics", difficulty: "foundation" },
  { q: "A value increases by 20% and then decreases by 20%. What is the net change from the original value?", options: ["No change", "4% decrease", "4% increase", "2% decrease"], answer: 1, why: "Starting from 100, a 20% increase gives 120. A 20% decrease of 120 is 24, leaving 96: a net 4% decrease.", topic: "Percentages", difficulty: "advanced" },
  { q: "A can complete a job in 12 days and B in 18 days. How long will they take together at constant rates?", options: ["6 days", "7.2 days", "8 days", "9 days"], answer: 1, why: "Their combined daily rate is 1/12 + 1/18 = 5/36 of the job. Time = 36/5 = 7.2 days.", topic: "Work and time", difficulty: "advanced" },
  { q: "Two fair six-sided dice are rolled. What is the probability that their total is 8?", options: ["1/6", "5/36", "1/9", "7/36"], answer: 1, why: "There are 36 equally likely ordered outcomes. Five give a total of 8: (2,6), (3,5), (4,4), (5,3), (6,2).", topic: "Probability", difficulty: "advanced" },

  {
    q: "Calculate 2.75 + 1.6.",
    options: ["3.35", "4.25", "4.35", "4.45"],
    answer: 2,
    why: "Write 1.6 as 1.60, then add 2.75 + 1.60 = 4.35.",
    topic: "Decimal operations",
    difficulty: "foundation"
  },
  {
    q: "What is 3/4 divided by 1/2?",
    options: ["3/8", "2/3", "3/2", "1/4"],
    answer: 2,
    why: "Divide by a fraction by multiplying by its reciprocal: 3/4 × 2/1 = 6/4 = 3/2.",
    topic: "Fraction operations",
    difficulty: "intermediate"
  },
  {
    q: "A shopkeeper buys an item for Rs. 600 and sells it for Rs. 690. What is the profit percentage?",
    options: ["10%", "12%", "15%", "18%"],
    answer: 2,
    why: "Profit = 690 − 600 = Rs. 90. Profit percentage = 90/600 × 100 = 15%.",
    topic: "Profit and loss",
    difficulty: "foundation"
  },
  {
    q: "An item bought for Rs. 1,200 is sold for Rs. 1,020. What is the loss percentage?",
    options: ["10%", "12%", "15%", "18%"],
    answer: 2,
    why: "Loss = 1,200 − 1,020 = Rs. 180. Loss percentage = 180/1,200 × 100 = 15%.",
    topic: "Profit and loss",
    difficulty: "intermediate"
  },
  {
    q: "What is the compound interest on Rs. 1,000 for 2 years at 10% per year, compounded annually?",
    options: ["Rs. 200", "Rs. 210", "Rs. 220", "Rs. 121"],
    answer: 1,
    why: "Amount = 1,000 × 1.10 × 1.10 = Rs. 1,210. Compound interest = 1,210 − 1,000 = Rs. 210.",
    topic: "Compound interest",
    difficulty: "intermediate"
  },
  {
    q: "A father is three times as old as his child. In 10 years, he will be twice as old as the child. How old is the child now?",
    options: ["8 years", "10 years", "12 years", "15 years"],
    answer: 1,
    why: "Let the child's age be x. Then 3x + 10 = 2(x + 10), so x = 10.",
    topic: "Age problems",
    difficulty: "intermediate"
  },
  {
    q: "Two litres of a 20% solution are mixed with three litres of a 40% solution. What is the concentration of the resulting mixture?",
    options: ["28%", "30%", "32%", "35%"],
    answer: 2,
    why: "The pure component is 0.20×2 + 0.40×3 = 1.6 litres in 5 litres total. 1.6/5 × 100 = 32%.",
    topic: "Mixture problems",
    difficulty: "advanced"
  },
  {
    q: "A cuboid is 5 cm long, 4 cm wide and 3 cm high. What is its volume?",
    options: ["12 cm³", "20 cm³", "47 cm³", "60 cm³"],
    answer: 3,
    why: "Volume of a cuboid = length × width × height = 5 × 4 × 3 = 60 cm³.",
    topic: "Mensuration",
    difficulty: "foundation"
  },
  {
    q: "A reading group records the following books read in one month: Ali 12, Sara 15, Hamza 9 and Noor 14. How many books were read altogether?",
    options: ["46", "48", "50", "52"],
    answer: 2,
    why: "Add the four values: 12 + 15 + 9 + 14 = 50 books.",
    topic: "Data interpretation",
    difficulty: "foundation"
  },
  {
    q: "Four identical machines complete a fixed job in 6 hours. If eight identical machines work at the same rate, how long should the job take?",
    options: ["2 hours", "3 hours", "4 hours", "12 hours"],
    answer: 1,
    why: "For a fixed job, machines and time are inversely proportional. Doubling the machines halves the time: 6 ÷ 2 = 3 hours.",
    topic: "Work and time",
    difficulty: "intermediate"
  },


  {
    q: "A number is divisible by both 6 and 8. Which is the smallest positive number it could be?",
    options: ["12", "18", "24", "36"], answer: 2,
    why: "The smallest common multiple of 6 and 8 is 24, so 24 is the least positive number divisible by both.",
    topic: "LCM and divisibility", difficulty: "foundation"
  },
  {
    q: "What is the highest common factor of 42 and 56?",
    options: ["7", "12", "14", "21"], answer: 2,
    why: "42 = 3 × 14 and 56 = 4 × 14; the greatest common factor is 14.",
    topic: "HCF and divisibility", difficulty: "foundation"
  },
  {
    q: "Evaluate: 3² + 2³.",
    options: ["13", "15", "17", "25"], answer: 2,
    why: "3² = 9 and 2³ = 8; 9 + 8 = 17.",
    topic: "Powers and roots", difficulty: "foundation"
  },
  {
    q: "A test has 40 questions. A learner answers 34 correctly. What percentage is correct?",
    options: ["80%", "82.5%", "85%", "87.5%"], answer: 2,
    why: "34 ÷ 40 × 100 = 85%.",
    topic: "Percentages", difficulty: "foundation"
  },
  {
    q: "A journey of 2 hours 30 minutes is how many minutes?",
    options: ["120", "130", "150", "180"], answer: 2,
    why: "Two hours are 120 minutes; adding 30 minutes gives 150 minutes.",
    topic: "Time and unit conversion", difficulty: "foundation"
  },
  {
    q: "A circular garden has radius 7 m. Using π = 22/7, what is its circumference?",
    options: ["22 m", "44 m", "49 m", "154 m"], answer: 1,
    why: "Circumference = 2πr = 2 × 22/7 × 7 = 44 m.",
    topic: "Mensuration", difficulty: "intermediate"
  },
  {
    q: "Solve: x/3 + 4 = 9.",
    options: ["12", "15", "18", "21"], answer: 1,
    why: "Subtract 4 from both sides: x/3 = 5. Multiply by 3 to get x = 15.",
    topic: "Algebra", difficulty: "intermediate"
  },
  {
    q: "A vehicle travels 72 km in 90 minutes. What is its average speed in km/h?",
    options: ["36", "42", "48", "54"], answer: 2,
    why: "90 minutes = 1.5 hours. Speed = 72 ÷ 1.5 = 48 km/h.",
    topic: "Speed, distance and time", difficulty: "intermediate"
  },
  {
    q: "A box contains 4 green, 3 yellow and 5 red balls. What is the probability of NOT selecting a yellow ball?",
    options: ["1/4", "1/3", "3/4", "5/12"], answer: 2,
    why: "There are 12 balls; 9 are not yellow. The probability is 9/12 = 3/4.",
    topic: "Probability", difficulty: "intermediate"
  },
  {
    q: "A shop gives successive discounts of 10% and then 20% on an item marked Rs. 1,000. What is the final price?",
    options: ["Rs. 700", "Rs. 720", "Rs. 750", "Rs. 800"], answer: 1,
    why: "After 10% off, the price is Rs. 900. A further 20% discount gives 900 × 0.80 = Rs. 720.",
    topic: "Percentages", difficulty: "advanced"
  },
{ q: "If 5 notebooks cost Rs. 450, what is the cost of 8 notebooks at the same rate?", options: ["Rs. 680", "Rs. 700", "Rs. 720", "Rs. 750"], answer: 2, why: "One notebook costs 450 ÷ 5 = Rs. 90. Eight cost 8 × 90 = Rs. 720.", topic: "Unitary method", difficulty: "foundation" },
  { q: "Solve the simultaneous equations x + y = 14 and x − y = 4. What is x?", options: ["5", "7", "9", "10"], answer: 2, why: "Adding the equations gives 2x = 18, so x = 9; then y = 5.", topic: "Algebra", difficulty: "advanced" }

];

export const SCIENCE: Mcq[] = [
  { q: "What is the SI unit of force?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1, why: "Force is measured in newtons." , topic: "SI units", difficulty: "foundation" },
  { q: "Which gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, why: "Plants use carbon dioxide and water to produce sugars during photosynthesis." , topic: "Photosynthesis", difficulty: "foundation" },
  { q: "Which organ pumps blood through the human body?", options: ["Lungs", "Liver", "Heart", "Kidney"], answer: 2, why: "The heart pumps blood through the circulatory system." , topic: "Human biology", difficulty: "foundation" },
  { q: "What is the chemical symbol for water?", options: ["CO₂", "H₂O", "O₂", "NaCl"], answer: 1, why: "A water molecule contains two hydrogen atoms and one oxygen atom." , topic: "Chemical formulae", difficulty: "foundation" },
  { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: 1, why: "Iron-rich dust gives Mars its reddish appearance." , topic: "Planetary science", difficulty: "foundation" },
  { q: "Which part of a plant mainly absorbs water from soil?", options: ["Flower", "Leaf", "Root", "Fruit"], answer: 2, why: "Roots absorb water and minerals from the soil." , topic: "Plant biology", difficulty: "foundation" },
  { q: "What is the approximate speed of light in a vacuum?", options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "300 m/s"], answer: 1, why: "The speed of light in a vacuum is approximately 300 million metres per second." , topic: "Physics constants", difficulty: "intermediate" },
  { q: "Which state of matter has a fixed volume but no fixed shape?", options: ["Solid", "Liquid", "Gas", "Plasma only"], answer: 1, why: "A liquid takes the shape of its container while keeping nearly fixed volume." , topic: "States of matter", difficulty: "foundation" },
  { q: "Which vitamin can the human body produce in the skin with suitable sunlight exposure?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], answer: 3, why: "Sunlight helps the skin produce vitamin D." , topic: "Vitamins and nutrition", difficulty: "foundation" },
  { q: "What is the centre of an atom called?", options: ["Electron cloud", "Nucleus", "Cell wall", "Molecule"], answer: 1, why: "The nucleus contains protons and neutrons." , topic: "Atomic structure", difficulty: "foundation" },
  { q: "Which instrument measures atmospheric pressure?", options: ["Thermometer", "Barometer", "Hygrometer", "Ammeter"], answer: 1, why: "A barometer measures atmospheric pressure." , topic: "Weather instruments", difficulty: "foundation" },
  { q: "Which of the following is a renewable energy source?", options: ["Coal", "Oil", "Solar energy", "Natural gas"], answer: 2, why: "Solar energy comes from sunlight and is renewable." , topic: "Renewable energy", difficulty: "foundation" },
  { q: "Which organelle is commonly called the powerhouse of the cell because it produces much of the cell's usable energy?", options: ["Nucleus","Mitochondrion","Ribosome","Cell wall"], answer: 1, why: "Mitochondria produce most of the ATP used by many eukaryotic cells.", topic: "Biology", difficulty: "foundation" },
  { q: "What is the approximate pH of a neutral aqueous solution at 25°C?", options: ["0","5","7","14"], answer: 2, why: "At 25°C, a neutral aqueous solution has pH 7.", topic: "Chemistry", difficulty: "foundation" },
  { q: "Why is a material medium required for sound to propagate?", options: ["It moves too slowly","It requires a material medium","It is always absorbed by light","Vacuum has too much pressure"], answer: 1, why: "Sound is a mechanical wave and needs particles in a medium to transmit vibrations.", topic: "Physics: waves", difficulty: "foundation", sources: [{ label: "NASA — Basics of Spaceflight", url: "https://science.nasa.gov/learn/basics-of-space-flight/" }] },
  { q: "What happens to the total resistance when identical resistors are connected in series?", options: ["It is less than each resistor","It equals the smallest resistor","Their resistances add together","It becomes zero"], answer: 2, why: "For resistors in series, total resistance is the sum of individual resistances.", topic: "Physics: electricity", difficulty: "intermediate" },
  { q: "Which blood cells primarily transport oxygen using haemoglobin?", options: ["Red blood cells","White blood cells","Platelets","Plasma proteins"], answer: 0, why: "Red blood cells contain haemoglobin, which binds and transports oxygen.", topic: "Biology: human body", difficulty: "foundation" },
  { q: "Which subatomic particle has a negative electric charge?", options: ["Proton","Neutron","Electron","Nucleus"], answer: 2, why: "An electron carries a negative elementary electric charge.", topic: "Physics: atoms", difficulty: "foundation" },
  { q: "Which process changes liquid water into water vapour from the surface of a liquid?", options: ["Condensation","Evaporation","Freezing","Deposition"], answer: 1, why: "Evaporation is the surface change from liquid to gas.", topic: "Earth science", difficulty: "foundation" },
  { q: "Which type of energy is stored in a stretched elastic band?", options: ["Chemical energy","Elastic potential energy","Nuclear energy","Sound energy"], answer: 1, why: "A stretched elastic object stores elastic potential energy.", topic: "Physics: energy", difficulty: "intermediate" },
  { q: "A 12-volt source is connected across a 4-ohm resistor. What current flows?", options: ["2 A", "3 A", "4 A", "48 A"], answer: 1, why: "Ohm's law gives I = V/R = 12/4 = 3 amperes.", topic: "Physics: electricity", difficulty: "intermediate" },
  { q: "An object has a mass of 200 g and a volume of 50 cm³. What is its density?", options: ["2 g/cm³", "3 g/cm³", "4 g/cm³", "5 g/cm³"], answer: 2, why: "Density = mass ÷ volume = 200 ÷ 50 = 4 g/cm³.", topic: "Physics: measurement", difficulty: "intermediate" },
  { q: "What is the main reason Earth experiences seasons?", options: ["Earth's distance from the Sun changes greatly", "Earth's axis is tilted as it orbits the Sun", "The Sun changes its direction every month", "The Moon blocks sunlight at different times"], answer: 1, why: "Earth's axial tilt changes the angle and duration of sunlight received by each hemisphere during its orbit.", topic: "Earth science", difficulty: "advanced" },
  { q: "Two resistors of 2 Ω and 3 Ω are connected in series to a 10 V source. What is the circuit current?", options: ["1 A", "2 A", "3 A", "5 A"], answer: 1, why: "Series resistance is 2 + 3 = 5 Ω. By Ohm's law, current = 10/5 = 2 A.", topic: "Physics: electricity", difficulty: "advanced" },

  { q: "What is the SI base unit of thermodynamic temperature?", options: ["Celsius", "Kelvin", "Joule", "Watt"], answer: 1, why: "The kelvin (K) is the SI base unit for thermodynamic temperature.", topic: "SI units", difficulty: "foundation", sources: [{ label: "NIST — SI Units", url: "https://www.nist.gov/pml/owm/metric-si/si-units" }] },
  { q: "What is the SI base unit of electric current?", options: ["Volt", "Ohm", "Ampere", "Coulomb"], answer: 2, why: "Electric current is measured in amperes (A), one of the seven SI base units.", topic: "Electricity", difficulty: "foundation", sources: [{ label: "NIST — SI Units", url: "https://www.nist.gov/pml/owm/metric-si/si-units" }] },
  { q: "Which SI unit is used to measure power?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: 1, why: "Power is the rate of energy transfer or work done; its SI unit is the watt (W).", topic: "Energy and power", difficulty: "foundation", sources: [{ label: "NASA — Units of Measure", url: "https://science.nasa.gov/learn/basics-of-space-flight/units/" }] },
  { q: "Which SI unit is used to measure energy?", options: ["Joule", "Ampere", "Hertz", "Tesla"], answer: 0, why: "The joule (J) is the SI derived unit of energy and work.", topic: "Energy and work", difficulty: "foundation", sources: [{ label: "NIST — SI Units", url: "https://www.nist.gov/pml/owm/metric-si/si-units" }] },
  { q: "According to Newton's third law, forces between two interacting bodies are:", options: ["Always in the same direction", "Equal in magnitude and opposite in direction", "Present only when bodies are moving", "Unrelated to each other"], answer: 1, why: "Newton's third law states that interacting bodies exert forces on each other that are equal in magnitude and opposite in direction.", topic: "Newton's laws", difficulty: "foundation", sources: [{ label: "NASA — Gravity and Mechanics", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter3-2/" }] },
  { q: "Which formula defines average density?", options: ["Volume ÷ mass", "Mass ÷ volume", "Mass × volume", "Force ÷ distance"], answer: 1, why: "Density is mass per unit volume, expressed as ρ = m/V.", topic: "Matter and density", difficulty: "foundation", sources: [{ label: "NIST — SI Units and Derived Quantities", url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes" }] },
  { q: "What is the SI unit of frequency?", options: ["Hertz", "Watt", "Pascal", "Volt"], answer: 0, why: "Frequency is measured in hertz (Hz), equivalent to one cycle per second.", topic: "Waves and frequency", difficulty: "foundation", sources: [{ label: "NASA — Units of Measure", url: "https://science.nasa.gov/learn/basics-of-space-flight/units/" }] },
  { q: "Which unit measures electrical resistance?", options: ["Ampere", "Ohm", "Watt", "Coulomb"], answer: 1, why: "Electrical resistance is measured in ohms (Ω); one ohm equals one volt per ampere.", topic: "Electric circuits", difficulty: "foundation", sources: [{ label: "NIST — SI Derived Units", url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes" }] },
  { q: "What is the SI unit of pressure?", options: ["Pascal", "Newton", "Joule", "Kelvin"], answer: 0, why: "Pressure is force per unit area and its SI derived unit is the pascal (Pa).", topic: "Pressure", difficulty: "foundation", sources: [{ label: "NIST — SI Derived Units", url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes" }] },
  { q: "During the water cycle, what is the name of the process in which liquid water becomes water vapour?", options: ["Condensation", "Evaporation", "Freezing", "Deposition"], answer: 1, why: "Evaporation is the change from liquid water to water vapour; it is an important part of the water cycle.", topic: "Water cycle", difficulty: "foundation", sources: [{ label: "USGS — Water Cycle", url: "https://www.usgs.gov/special-topics/water-science-school/science/water-cycle" }] },
  { q: "What is the primary role of DNA in living organisms?", options: ["To store hereditary information", "To pump blood", "To digest food", "To transport oxygen in red blood cells"], answer: 0, why: "DNA carries genetic instructions used in growth, development, functioning and reproduction.", topic: "Genetics", difficulty: "intermediate", sources: [{ label: "National Human Genome Research Institute — DNA Fact Sheet", url: "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet" }] },
  { q: "Why can sound not travel through a perfect vacuum?", options: ["It requires a material medium to transmit vibrations", "It travels only through metals", "Its frequency becomes zero", "Vacuum absorbs all sound energy"], answer: 0, why: "Sound is a mechanical wave and needs particles in a medium to pass on vibrations; a perfect vacuum has no such particles.", topic: "Sound waves", difficulty: "intermediate", sources: [{ label: "NASA — Basics of Spaceflight", url: "https://science.nasa.gov/learn/basics-of-space-flight/" }] },
];

export const ICT: Mcq[] = [
  {
    q: "What does the abbreviation ICT stand for?",
    options: ["Information and Communication Technology", "Integrated Computer Transfer", "Internet Control Technique", "Information Coding Tool"],
    answer: 0,
    why: "ICT means Information and Communication Technology. It covers digital tools and systems used to create, process, store and communicate information.",
    topic: "ICT fundamentals",
    difficulty: "foundation"
  },
  {
    q: "Which statement correctly distinguishes computer hardware from software?",
    options: ["Hardware is physical equipment; software is the instructions and programs it runs.", "Hardware is always online; software always works offline.", "Hardware means files; software means cables.", "Hardware and software are two names for the same thing."],
    answer: 0,
    why: "Hardware refers to physical components such as a keyboard or processor. Software consists of programs and instructions used by the computer.",
    topic: "Hardware and software",
    difficulty: "foundation"
  },
  {
    q: "What is the primary role of a computer's CPU?",
    options: ["To display images on the monitor only", "To execute instructions and process data", "To store files permanently when power is off", "To connect a computer to a wireless network"],
    answer: 1,
    why: "The Central Processing Unit executes program instructions and performs processing operations. It is not the same as long-term storage or a network adapter.",
    topic: "Computer hardware",
    difficulty: "foundation",
    sources: [{ label: "ODNI Cyber Explore — computer components", url: "https://www.odni.gov/ncsc/e-Learning_CyberExplore/pdf/Cyber_Explore_Transcript.pdf" }]
  },
  {
    q: "Which description best fits RAM in a typical computer?",
    options: ["Long-term removable storage", "Temporary working memory used by active programs", "A device that routes internet traffic", "A program that protects against phishing"],
    answer: 1,
    why: "RAM holds data and instructions that the system is actively using. It is volatile memory, so its contents are normally lost when power is removed.",
    topic: "Memory and storage",
    difficulty: "foundation",
    sources: [{ label: "ODNI Cyber Explore — computer components", url: "https://www.odni.gov/ncsc/e-Learning_CyberExplore/pdf/Cyber_Explore_Transcript.pdf" }]
  },
  {
    q: "Which task is normally performed by an operating system?",
    options: ["Managing hardware resources, files and running applications", "Manufacturing the computer's processor", "Providing electricity to the building", "Replacing every application installed by the user"],
    answer: 0,
    why: "An operating system coordinates system resources and provides services for applications and users.",
    topic: "Operating systems",
    difficulty: "foundation",
    sources: [{ label: "ODNI Cyber Explore — computer components", url: "https://www.odni.gov/ncsc/e-Learning_CyberExplore/pdf/Cyber_Explore_Transcript.pdf" }]
  },
  {
    q: "Which device is designed to retain files when a computer is switched off?",
    options: ["RAM module", "CPU register", "Solid-state drive (SSD)", "Processor cache"],
    answer: 2,
    why: "An SSD is non-volatile storage. Unlike ordinary RAM, it retains saved data when the device has no power.",
    topic: "Memory and storage",
    difficulty: "foundation"
  },
  {
    q: "A school connects computers in one building so they can share a printer and files. Which network type best describes this arrangement?",
    options: ["LAN", "WAN", "Satellite navigation system", "Standalone device"],
    answer: 0,
    why: "A Local Area Network (LAN) connects devices within a limited area such as a home, office or school building.",
    topic: "Computer networks",
    difficulty: "foundation"
  },
  {
    q: "What is the main purpose of the Domain Name System (DNS)?",
    options: ["To translate human-readable domain names into information used to locate internet services", "To increase a computer's physical memory", "To scan a keyboard for typing errors", "To encrypt every file stored on a device"],
    answer: 0,
    why: "DNS is a distributed naming system. It lets users access internet services through domain names rather than needing to remember numerical addresses.",
    topic: "Internet and networking",
    difficulty: "intermediate",
    sources: [{ label: "IETF — Domain Names: Concepts and Facilities (RFC 1034)", url: "https://www.rfc-editor.org/rfc/rfc1034" }]
  },
  {
    q: "In ordinary web browsing, what does HTTP define?",
    options: ["Rules for request-and-response communication between web clients and servers", "The physical size of a monitor", "A method for charging a laptop battery", "A format used only for spreadsheet formulas"],
    answer: 0,
    why: "HTTP is a stateless application-level protocol used for communication between clients and servers on the web.",
    topic: "Web and internet",
    difficulty: "intermediate",
    sources: [{ label: "IETF — HTTP Semantics (RFC 9110)", url: "https://www.rfc-editor.org/rfc/rfc9110" }]
  },
  {
    q: "What additional protection is normally provided when a website uses HTTPS?",
    options: ["It guarantees that every statement on the website is true.", "It protects the connection using TLS, helping provide confidentiality and integrity in transit.", "It makes the device immune to all malware.", "It removes the need for a strong account password."],
    answer: 1,
    why: "HTTPS uses HTTP over a TLS-protected connection. Encryption and integrity protections help protect data while it travels between the browser and server; they do not guarantee that a site is trustworthy.",
    topic: "Web and internet",
    difficulty: "intermediate",
    sources: [{ label: "IETF — The Transport Layer Security (TLS) Protocol Version 1.3 (RFC 8446)", url: "https://www.rfc-editor.org/rfc/rfc8446" }]
  },
  {
    q: "An email claims to be from a trusted service and urgently asks you to enter your password through an unfamiliar link. What is the safest interpretation?",
    options: ["It may be a phishing attempt; verify through the service's official app or website instead of using the link.", "It is safe because the message uses the service's logo.", "Forward it to everyone so they can test the link.", "Reply with your password to confirm your identity."],
    answer: 0,
    why: "Phishing messages imitate trusted organisations to trick people into revealing information or taking unsafe actions. Avoid the link and report the suspicious message through the appropriate channel.",
    topic: "Cyber safety",
    difficulty: "foundation",
    sources: [{ label: "CISA — Cybersecurity 101", url: "https://www.cisa.gov/sites/default/files/publications/cybersecurity_101_tip_sheet_2022_092022.pdf" }]
  },
  {
    q: "What does multi-factor authentication (MFA) add to a sign-in process?",
    options: ["A second or additional type of evidence to verify the user's identity", "A second username that is shared with friends", "A guarantee that a device can never be compromised", "An automatic copy of every file to a printer"],
    answer: 0,
    why: "MFA requires more than one authentication factor, making account access harder to compromise if a password alone is exposed.",
    topic: "Cyber safety",
    difficulty: "intermediate",
    sources: [{ label: "NIST — Cybersecurity Basics", url: "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics" }]
  },
  {
    q: "Why should important files be backed up regularly?",
    options: ["A backup can help restore information if the original is lost, damaged or unavailable.", "A backup makes every file impossible to change.", "A backup automatically proves that a file is accurate.", "A backup removes the need to protect account access."],
    answer: 0,
    why: "A separate, usable backup supports recovery after accidental deletion, device failure or a security incident. Backups should be protected and periodically checked.",
    topic: "Data management and safety",
    difficulty: "foundation",
    sources: [{ label: "NIST — Cybersecurity Basics", url: "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics" }]
  },
];
;

export const WAT: WatItem[] = [
  { w: "Responsibility", hint: "Write one natural sentence about a responsibility you have handled." },
  { w: "Teamwork", hint: "Describe a useful action that helps a group work together." },
  { w: "Leadership", hint: "Use a practical example rather than a slogan." },
  { w: "Time", hint: "Explain how you organise a task or schedule." },
  { w: "Help", hint: "Describe a respectful and realistic way to help someone." },
  { w: "Learning", hint: "Connect the word to a genuine learning habit." },
  { w: "Friendship", hint: "Write about trust, respect or shared effort." },
  { w: "Pakistan", hint: "Use one specific, meaningful idea rather than a speech." },
  { w: "Decision", hint: "Mention evidence, priorities or consequences." },
  { w: "Success", hint: "Connect progress with preparation and effort." },
  { w: "Honesty", hint: "Give a clear example of truthful behaviour." },
  { w: "Mountain", hint: "Use a simple geography fact or a learning example." },
  { w: "Mistake", hint: "Explain how a mistake can improve a future method." },
  { w: "Future", hint: "Write one realistic goal and a next step." },
  { w: "Respect", hint: "Show how you listen to different views." },
  { w: "Curiosity", hint: "Describe how a question can lead to learning." },
  { w: "Communication", hint: "Show how clear words help a team." },
  { w: "Confidence", hint: "Connect confidence with preparation and experience." },
  { w: "Kindness", hint: "Describe one practical and considerate action." },
  { w: "Integrity", hint: "Write about consistency between values and actions." },
  { w: "Patience", hint: "Connect patience with listening or careful work." },
  { w: "Courage", hint: "Describe a sensible action taken despite uncertainty." },
  { w: "Knowledge", hint: "Explain how you check whether information is reliable." },
  { w: "Community", hint: "Mention a constructive contribution to a shared space." },
  { w: "Improvement", hint: "Describe a small step that makes a task better." },
  { w: "Cooperation", hint: "Give a realistic example of sharing work." },
];

export const SRT: SrtItem[] = [
  { s: "Your group has two assignments due on the same afternoon and not enough time for both at once.", teach: "Clarify the deadlines, divide the work fairly, agree on priorities and update the teacher if support is needed." },
  { s: "A classmate is being left out of a group discussion.", teach: "Invite their view, listen respectfully and bring the group back to the shared task." },
  { s: "You notice that a figure in your report may be incorrect shortly before submission.", teach: "Check the source, correct the figure and tell the team what changed." },
  { s: "Two teammates disagree about which topic to present.", teach: "Hear both reasons, compare time and evidence, then agree on a clear decision." },
  { s: "You promised to help with a task but realise your schedule is full.", teach: "Inform the person early, explain honestly and agree on a realistic alternative." },
  { s: "A new student is unsure how to use the library catalogue.", teach: "Show the basic steps, let them try and point them to the librarian for further help." },
  { s: "You receive feedback that your presentation was difficult to follow.", teach: "Ask which part was unclear, organise the points and practise a shorter version." },
  { s: "A team member takes credit for work completed by several people.", teach: "Stay calm, describe each person's contribution factually and ask for fair acknowledgement." },
  { s: "You discover that you entered the wrong date in a form.", teach: "Correct it through the proper process and notify the person receiving the form." },
  { s: "A meeting is about to begin but the agenda has not been shared.", teach: "Suggest a short agenda, confirm the goal and keep the discussion organised." },
  { s: "Your study group has different levels of experience with the topic.", teach: "Start with the basics, invite questions and divide practice according to learning needs." },
  { s: "A friend asks you to confirm a statement that you know is inaccurate.", teach: "Do not repeat it as fact. Explain what you know and check a reliable source together." },
  { s: "You have to speak on a topic that is new to you.", teach: "Identify what is known, verify basic facts and separate facts from uncertainty." },
  { s: "A teammate is quiet after receiving constructive feedback.", teach: "Give them time, ask if they want to discuss it and focus on one practical improvement." },
  { s: "Your group is behind schedule on a community learning plan.", teach: "Review what remains, divide manageable tasks and coordinate with the organiser." },
  { s: "You find that two sources give different dates for an event.", teach: "Check the original source, identify the event date and publication date, then record the uncertainty." },
  { s: "A younger learner asks you to explain a difficult topic.", teach: "Break the topic into simple steps, give an example and check what they understood." },
  { s: "A team has limited books and several people need them before an exam.", teach: "Create a fair schedule, communicate it clearly and make useful shared notes." },
];

export const SCT: string[] = [
  "When I make a mistake, I…",
  "A good teammate…",
  "I feel confident when…",
  "My main learning goal is…",
  "When people disagree, I…",
  "A responsibility I value is…",
  "I improve a weakness by…",
  "A useful lesson I learned was…",
  "When time is limited, I…",
  "I show respect by…",
  "My friends can rely on me to…",
  "A good decision requires…",
  "I learn best when…",
  "When I do not know an answer, I…",
  "My community can benefit when…",
  "One skill I want to develop is…",
  "I handle feedback by…",
  "A fair leader should…",
];

export const TAT: TatItem[] = [
  { title: "Class project", scene: "A small group is gathered around a table with books and notes. One student is explaining a chart while the others review the work.", teach: "Write a realistic story about planning, sharing tasks, checking information and presenting the result together." },
  { title: "Community library", scene: "A volunteer is arranging books while two younger students look at a notice board.", teach: "Show a practical initiative, respectful communication and a useful outcome for the learners." },
  { title: "Sports team meeting", scene: "A team is seated after practice. A coach is listening while one player points to a simple schedule.", teach: "Focus on listening, learning from feedback and agreeing on a fair next step." },
  { title: "Science exhibition", scene: "A display table holds a model and labelled cards. Three students are preparing to explain it to visitors.", teach: "Write about preparation, checking facts, sharing speaking roles and responding to questions." },
  { title: "Study timetable", scene: "A student has a calendar open beside notebooks and is discussing a weekly plan with a classmate.", teach: "Use a clear goal, realistic scheduling and regular review. Avoid an unrealistically perfect ending." },
  { title: "Local heritage project", scene: "A group is looking at old photographs and a map during a school heritage project.", teach: "Show curiosity, source checking, teamwork and respect for local history." },
  { title: "School garden", scene: "Two students are looking at a small school garden and discussing a labelled planting plan.", teach: "Describe a simple plan, care for shared resources and a realistic outcome." },
  { title: "Presentation practice", scene: "A learner is standing beside a board while two classmates listen and offer feedback.", teach: "Show preparation, calm communication, feedback and a practical improvement." },
];

export const INTERVIEW: PromptItem[] = [
  { title: "Personal introduction", prompt: "Tell me about yourself.", teach: "Give a concise introduction, mention a genuine interest and include one real example of responsibility or learning." },
  { title: "Motivation", prompt: "Why are you interested in this service?", teach: "Explain one genuine reason and connect it to accurate research. Avoid copied slogans." },
  { title: "Service awareness", prompt: "What do you understand about the broad responsibilities of this service?", teach: "Use official public information. Explain what you have learned and acknowledge what you still need to research." },
  { title: "Strengths", prompt: "Which personal strength can you demonstrate with a real example?", teach: "Name one strength, describe the situation and explain your action and its outcome." },
  { title: "Development area", prompt: "What is one area you are working to improve?", teach: "Choose a genuine area for development and describe a practical step you are taking." },
  { title: "Academic learning", prompt: "Which subject do you enjoy studying, and why?", teach: "Give a specific example of a topic that interested you and explain what you learned." },
  { title: "Team contribution", prompt: "Describe a time you contributed to a group task.", teach: "Explain the shared goal, your actual role, how you worked with others and what happened." },
  { title: "Handling feedback", prompt: "Tell me about feedback that helped you improve.", teach: "Describe the feedback fairly and explain the change you made." },
  { title: "A challenge", prompt: "Describe a challenge you handled responsibly.", teach: "Use a real example. Keep the facts accurate and explain what you learned." },
  { title: "Current affairs", prompt: "Discuss one recent issue you have researched.", teach: "State the event date, source, confirmed facts, context and what remains uncertain." },
  { title: "Unknown answer", prompt: "What would you do if you were asked a question you could not answer?", teach: "Acknowledge uncertainty respectfully. Do not invent an answer; explain how you would verify it." },
  { title: "Final question", prompt: "Is there anything you would like to add or ask?", teach: "Add a relevant point only if it is useful. A brief, polite response is sufficient." },
];

export const LECTURETTE: PromptItem[] = [
  { title: "Education", prompt: "Give a short talk on the importance of education.", teach: "Use an opening, two or three connected ideas, one example and a short conclusion." },
  { title: "Water conservation", prompt: "Explain why water conservation matters in Pakistan.", teach: "Discuss everyday use, agriculture, infrastructure and practical conservation without making unsupported claims." },
  { title: "Social media", prompt: "Discuss benefits and challenges of social media.", teach: "Balance communication and learning benefits with privacy, misinformation and time-management concerns." },
  { title: "Youth contribution", prompt: "How can young people contribute to their communities?", teach: "Use practical examples such as learning support, volunteering and responsible participation." },
  { title: "Climate", prompt: "Explain one climate-related challenge and how communities can prepare.", teach: "Separate the scientific explanation from local impacts and preparedness measures." },
  { title: "Leadership", prompt: "Describe a leader you respect and explain why.", teach: "Choose real actions and specific qualities rather than offering general praise." },
  { title: "Time management", prompt: "How can students manage time during examinations?", teach: "Discuss realistic planning, short revision blocks, sleep and breaks." },
  { title: "Science in daily life", prompt: "Explain how science improves everyday life.", teach: "Choose a few examples, explain their use and avoid exaggerated claims." },
  { title: "Reading habits", prompt: "Why is regular reading useful?", teach: "Connect reading with vocabulary, comprehension, curiosity and informed decisions." },
  { title: "Teamwork", prompt: "What makes a group work effectively?", teach: "Discuss shared goals, listening, clear roles, fairness and review." },
];

export const GPE: PromptItem[] = [
  { title: "School event schedule", prompt: "Your class has one afternoon to organise a reading event, a science display and a welcome desk. There are eight volunteers and limited rooms. Prepare a fair schedule.", teach: "Clarify the three goals, allocate roles by interest, check room availability and add a short review point." },
  { title: "Community learning day", prompt: "A community centre can host two learning sessions, but three groups have requested the space. Create a plan that gives each group a fair opportunity.", teach: "Compare group sizes and timing, communicate constraints clearly and rotate access fairly." },
  { title: "Study group resources", prompt: "Ten learners share a small collection of reference books and have different exam dates. Plan how they can use the resources fairly.", teach: "List the deadlines, create a transparent booking schedule and share summaries without restricting access." },
  { title: "Campus information desk", prompt: "A school information day has visitors, a short schedule and volunteers with different language skills. Organise the desk.", teach: "Set clear roles, make directions easy to understand and create a simple escalation path for unanswered questions." },
  { title: "Project deadline", prompt: "A group project is due tomorrow. One section is incomplete and two members are unsure who is responsible for it.", teach: "Confirm the missing work, agree on roles and deadlines, and inform the supervisor early if help is needed." },
  { title: "Shared study space", prompt: "Two student groups need the same quiet room at the same time. Suggest a fair solution.", teach: "Confirm each group's needs, compare alternative times and communicate the agreed schedule." },
];

export const COMMAND: PromptItem[] = [
  { title: "Organise a study circle", prompt: "Coordinate a small study circle with different subjects and learning levels.", teach: "Set a shared goal, invite input, divide short tasks and review progress respectfully." },
  { title: "Prepare a class presentation", prompt: "Your group has one day to prepare a short presentation and members have different strengths.", teach: "Agree on the main message, assign speaking, research and design roles, then rehearse hand-offs." },
  { title: "Resolve a schedule clash", prompt: "Two school activities need the same room at the same time. Coordinate a workable solution.", teach: "Check constraints, ask each organiser what is essential and suggest a fair timetable." },
  { title: "Correct a shared report", prompt: "Your team discovers that a key fact in its report may be outdated.", teach: "Verify the fact, update the report, explain the change and retain the source." },
];

export const OBSTACLES: { n: string; t: string; coach: string }[] = [
  { n: "Supervised assessment activities", t: "Some selection centres may use structured group or individual activities.", coach: "Treat these as supervised assessments only. Do not recreate equipment or physical tasks independently; follow authorised staff instructions." },
];

export const OLQS: { name: string; means: string }[] = [
  { name: "Effective intelligence", means: "Applying understanding to a new problem rather than repeating memorised words." },
  { name: "Reasoning", means: "Connecting evidence, causes and conclusions logically." },
  { name: "Organising ability", means: "Arranging people, time and resources around a shared goal." },
  { name: "Power of expression", means: "Communicating ideas clearly and appropriately." },
  { name: "Social adaptability", means: "Working respectfully with people in different settings." },
  { name: "Cooperation", means: "Sharing work and recognising other people's contributions." },
  { name: "Sense of responsibility", means: "Following through on agreed tasks and communicating changes early." },
  { name: "Initiative", means: "Taking a sensible first step when action is needed." },
  { name: "Self-confidence", means: "Expressing a considered view without dismissing others." },
  { name: "Decision making", means: "Comparing options, evidence and likely consequences." },
  { name: "Influence", means: "Helping a group understand a clear and reasoned suggestion." },
  { name: "Liveliness", means: "Taking a constructive and engaged part in shared work." },
  { name: "Determination", means: "Continuing steadily while adapting the method when necessary." },
  { name: "Courage", means: "Doing the responsible thing even when it is uncomfortable." },
  { name: "Stamina", means: "Maintaining a balanced approach to sustained learning and responsibilities." },
];

export const DAY_MAP: { day: string; title: string; body: string }[] = [
  { day: "01", title: "Understand the process", body: "Read official candidate guidance and understand the broad assessment areas. Procedures can change by entry." },
  { day: "02", title: "Reasoning and academics", body: "Practise verbal, non-verbal, English, mathematics and everyday science with explanations." },
  { day: "03", title: "Reflection and communication", body: "Use original writing prompts, organise real experiences and practise respectful discussion." },
  { day: "04", title: "General awareness", body: "Study Pakistan affairs, geography, countries, oceans, organisations and source verification." },
  { day: "05", title: "Review and next steps", body: "Review mistakes, prepare clear interview notes and choose topics to revisit." },
];

export const PHYSICAL_TARGETS: { k: string; target: string; note: string }[] = [
  { k: "Everyday movement", target: "Comfortable and age-appropriate", note: "Choose enjoyable activity that fits your day. This is not an ISSB target." },
  { k: "Rest and recovery", target: "Regular", note: "Sleep, breaks and recovery are part of a balanced routine." },
  { k: "Mobility", target: "Gentle", note: "Avoid pain, forced ranges or training to exhaustion. Ask a trusted adult or qualified coach for guidance." },
];

export const WEEK_PLAN: { d: string; t: string }[] = [
  { d: "Mon", t: "Review one lesson and complete a short reasoning quiz. Take a break afterwards." },
  { d: "Tue", t: "Study English or mathematics basics and note one question to revisit." },
  { d: "Wed", t: "Complete an original writing prompt and review clarity and structure." },
  { d: "Thu", t: "Study geography, Pakistan affairs or science. Verify important facts." },
  { d: "Fri", t: "Review mistakes and adjust the study plan. Leave time for rest." },
  { d: "Sat", t: "Try a mixed practice set and read every explanation." },
  { d: "Sun", t: "Rest, read for interest and choose one realistic learning goal for next week." },
];

export const MISTAKES = [
  "Memorising scripted personal answers instead of reflecting on real experiences.",
  "Studying only one subject and ignoring the rest of a balanced plan.",
  "Interrupting others instead of listening during a discussion.",
  "Using outdated current-affairs facts without checking dates.",
  "Treating an app practice score as an official selection result.",
  "Ignoring instructions in the current call letter.",
  "Sharing passwords, API keys or sensitive identity details in forms.",
  "Forgetting that rest and balanced routines support learning.",
];

export const KINDS = [
  "verbal", "nonverbal", "gk", "english", "maths", "science", "ict",
  "wat", "tat", "srt", "sct", "interview", "lecturette", "gpe", "command", "mock",
] as const;
export type Kind = (typeof KINDS)[number];
