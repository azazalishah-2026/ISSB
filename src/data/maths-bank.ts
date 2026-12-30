import type { Mcq } from "./question-types.ts";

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
  { q: "Solve the simultaneous equations x + y = 14 and x − y = 4. What is x?", options: ["5", "7", "9", "10"], answer: 2, why: "Adding the equations gives 2x = 18, so x = 9; then y = 5.", topic: "Algebra", difficulty: "advanced" },

  { q: "A shop marks an item 25% above its cost price and then gives a 10% discount on the marked price. What is the profit percentage?", options: ["10%", "12.5%", "15%", "17.5%"], answer: 1, why: "Let cost price be Rs. 100. Marked price = 125; after 10% discount, selling price = 112.5. Profit = 12.5%.", topic: "Profit and loss", difficulty: "advanced" },
  { q: "A sum becomes Rs. 1,331 after 3 years at 10% compound interest per year. What was the principal?", options: ["Rs. 900", "Rs. 1,000", "Rs. 1,100", "Rs. 1,210"], answer: 1, why: "Amount = P × 1.1³ = 1.331P. Therefore P = 1,331 ÷ 1.331 = Rs. 1,000.", topic: "Compound interest", difficulty: "advanced" },
  { q: "The average of 8 numbers is 15. If one number, 22, is removed, what is the average of the remaining 7 numbers?", options: ["13", "14", "14.5", "15"], answer: 1, why: "The original total is 8 × 15 = 120. The new total is 120 − 22 = 98; 98 ÷ 7 = 14.", topic: "Averages", difficulty: "intermediate" },
  { q: "A vehicle covers the first 60 km at 30 km/h and the next 60 km at 60 km/h. What is its average speed for the whole journey?", options: ["35 km/h", "40 km/h", "45 km/h", "50 km/h"], answer: 1, why: "Total distance = 120 km. Time = 60/30 + 60/60 = 3 hours. Average speed = 120/3 = 40 km/h.", topic: "Speed, distance and time", difficulty: "advanced" },
  { q: "If 15 workers finish a task in 12 days, how many workers are needed to finish the same task in 9 days at the same rate?", options: ["18", "20", "22", "24"], answer: 1, why: "Total work = 15 × 12 = 180 worker-days. Required workers = 180 ÷ 9 = 20.", topic: "Work and time", difficulty: "intermediate" },
  { q: "A map uses a scale of 1:50,000. What actual distance does 4 cm on the map represent?", options: ["500 m", "1 km", "2 km", "5 km"], answer: 2, why: "4 × 50,000 = 200,000 cm = 2,000 m = 2 km.", topic: "Scale and proportion", difficulty: "intermediate" },
  { q: "A rectangular tank is 2 m long, 1.5 m wide and 1 m deep. What is its capacity in litres when full?", options: ["300 L", "1,500 L", "2,000 L", "3,000 L"], answer: 3, why: "Volume = 2 × 1.5 × 1 = 3 m³. Since 1 m³ = 1,000 litres, capacity = 3,000 litres.", topic: "Mensuration", difficulty: "intermediate" },
  { q: "A bag contains 4 white, 3 black and 5 red balls. What is the probability of selecting a ball that is not black?", options: ["1/4", "1/3", "3/4", "5/12"], answer: 2, why: "There are 12 balls; 9 are not black. Probability = 9/12 = 3/4.", topic: "Probability", difficulty: "foundation" },
  { q: "Solve the simultaneous equations: 2x + y = 11 and x − y = 1. What is x?", options: ["3", "4", "5", "6"], answer: 1, why: "Adding the equations gives 3x = 12, so x = 4; then y = 3.", topic: "Algebra", difficulty: "intermediate" },
  { q: "A number is first decreased by 10% and then increased by 10%. What is the net result compared with the original number?", options: ["No change", "1% decrease", "1% increase", "2% decrease"], answer: 1, why: "Starting from 100, a 10% decrease gives 90; a 10% increase on 90 gives 99. The net change is a 1% decrease.", topic: "Percentages", difficulty: "advanced" },
  { q: "The ratio of the ages of A and B is 4:5. If their total age is 45 years, how old is B?", options: ["20 years", "25 years", "28 years", "30 years"], answer: 1, why: "There are 9 equal parts. One part = 45 ÷ 9 = 5; B's age = 5 × 5 = 25 years.", topic: "Ratios and ages", difficulty: "foundation" },
  { q: "A data set contains 4, 7, 7, 9, 13 and 20. What is its mode?", options: ["4", "7", "9", "10"], answer: 1, why: "The mode is the value that occurs most often. Seven appears twice; all other values appear once.", topic: "Statistics", difficulty: "foundation" },

  { q: "A fair coin is tossed twice. What is the probability of getting exactly one head?", options: ["1/4", "1/2", "3/4", "1"], answer: 1, why: "The equally likely outcomes are HH, HT, TH and TT. Exactly one head occurs in HT and TH, so the probability is 2/4 = 1/2.", topic: "Probability", difficulty: "intermediate" },
  { q: "Tap A can fill a tank in 6 hours and tap B can fill it in 3 hours. How long will they take working together at constant rates?", options: ["1 hour", "2 hours", "3 hours", "4 hours"], answer: 1, why: "Their combined rate is 1/6 + 1/3 = 1/2 of the tank per hour. The tank therefore takes 2 hours to fill.", topic: "Work and time", difficulty: "advanced" },
  { q: "A train 180 metres long passes a stationary pole at 54 km/h. How many seconds does it take to pass the pole?", options: ["10 seconds", "12 seconds", "15 seconds", "18 seconds"], answer: 1, why: "54 km/h = 15 m/s. Time = distance ÷ speed = 180 ÷ 15 = 12 seconds.", topic: "Speed, distance and time", difficulty: "advanced" },
  { q: "The side of a square is 10 cm. What is the length of its diagonal?", options: ["10 cm", "10√2 cm", "20 cm", "5√2 cm"], answer: 1, why: "The diagonal is the hypotenuse of a right triangle with two 10 cm sides. By Pythagoras, d² = 10² + 10² = 200, so d = 10√2 cm.", topic: "Geometry", difficulty: "intermediate" },
  { q: "In one class, 20 students have an average score of 60. Another class has 30 students with an average score of 70. What is the combined average?", options: ["64", "65", "66", "68"], answer: 2, why: "The combined total is 20 × 60 + 30 × 70 = 3,300. Divide by 50 students: 3,300 ÷ 50 = 66.", topic: "Statistics", difficulty: "advanced" },
  { q: "An amount increases by 20% and then decreases by 20%. What is the net change from the original amount?", options: ["No change", "4% decrease", "4% increase", "2% decrease"], answer: 1, why: "Starting with 100, a 20% increase gives 120. A 20% decrease on 120 gives 96, which is 4% below the original.", topic: "Percentages", difficulty: "advanced" },
  { q: "Rs. 2,400 is divided between two people in the ratio 3:5. How much does the person with the larger share receive?", options: ["Rs. 900", "Rs. 1,200", "Rs. 1,500", "Rs. 1,800"], answer: 2, why: "There are 8 equal parts. One part is 2,400 ÷ 8 = Rs. 300. The larger share is 5 × 300 = Rs. 1,500.", topic: "Ratios", difficulty: "foundation" },
  { q: "Solve 3(2x − 1) = 21. What is the value of x?", options: ["3", "4", "5", "6"], answer: 1, why: "Divide by 3 to get 2x − 1 = 7. Add 1: 2x = 8, so x = 4.", topic: "Algebra", difficulty: "foundation" },


  { q: "A library records books borrowed as follows: January 120, February 150, March 180 and April 150. How many books were borrowed in total?", options: ["540", "570", "600", "620"], answer: 2, why: "Add the four monthly values: 120 + 150 + 180 + 150 = 600 books.", topic: "Data interpretation", difficulty: "foundation" },
  { q: "Using the library data (January 120, February 150, March 180, April 150), in which month were the most books borrowed?", options: ["January", "February", "March", "April"], answer: 2, why: "March has 180 books, the largest value in the four-month data set.", topic: "Data interpretation", difficulty: "foundation" },
  { q: "Library borrowing rose from 120 books in January to 180 in March. What was the percentage increase?", options: ["25%", "40%", "50%", "60%"], answer: 2, why: "The increase is 180 − 120 = 60. Percentage increase = (60 ÷ 120) × 100 = 50%.", topic: "Data interpretation", difficulty: "intermediate" },
  { q: "The library borrowed 120, 150, 180 and 150 books from January to April. What was the average number borrowed per month?", options: ["140", "145", "150", "155"], answer: 2, why: "The total is 600 books across four months. Average = 600 ÷ 4 = 150 books.", topic: "Data interpretation", difficulty: "intermediate" },
  { q: "In the library data, February had 150 books borrowed and April also had 150. What is the ratio of February to April borrowing in simplest form?", options: ["1:2", "2:1", "1:1", "3:2"], answer: 2, why: "Both months recorded 150 books. The ratio 150:150 simplifies to 1:1.", topic: "Data interpretation", difficulty: "foundation" },
  { q: "A school records attendance in three classes: Class A 36 of 40 learners, Class B 42 of 50, and Class C 24 of 30. Which class has the highest attendance percentage?", options: ["Class A", "Class B", "Class C", "All are equal"], answer: 0, why: "Class A is 36/40 = 90%, Class B is 42/50 = 84%, and Class C is 24/30 = 80%. Class A has the highest attendance percentage." , topic: "Data interpretation", difficulty: "intermediate" },
  { q: "A school records attendance: Class A 36/40, Class B 42/50 and Class C 24/30. Which class has the lowest attendance percentage?", options: ["Class A", "Class B", "Class C", "Classes B and C"], answer: 2, why: "The rates are 90%, 84% and 80%. Class C has the lowest attendance percentage.", topic: "Data interpretation", difficulty: "intermediate" },
  { q: "A shop records weekly sales: Monday Rs. 4,500, Tuesday Rs. 5,000, Wednesday Rs. 3,500 and Thursday Rs. 7,000. What is the total sales amount?", options: ["Rs. 18,000", "Rs. 19,000", "Rs. 20,000", "Rs. 21,000"], answer: 2, why: "Add the four daily amounts: 4,500 + 5,000 + 3,500 + 7,000 = Rs. 20,000.", topic: "Data interpretation", difficulty: "foundation" },
  { q: "A shop records weekly sales: Monday Rs. 4,500, Tuesday Rs. 5,000, Wednesday Rs. 3,500 and Thursday Rs. 7,000. By what percentage did sales rise from Wednesday to Thursday?", options: ["50%", "75%", "100%", "125%"], answer: 2, why: "The increase is Rs. 3,500. Divide by Wednesday's Rs. 3,500 and multiply by 100: 100%.", topic: "Data interpretation", difficulty: "advanced" },
  { q: "A transport survey records 18 learners travelling by bus, 12 by bicycle and 10 on foot. What fraction travel by bicycle?", options: ["3/10", "2/5", "1/4", "3/8"], answer: 0, why: "There are 40 learners in total. The bicycle fraction is 12/40, which simplifies to 3/10.", topic: "Data interpretation", difficulty: "foundation" },
  { q: "Sets A = {1, 2, 3, 4} and B = {3, 4, 5}. How many elements are in the intersection of A and B?", options: ["1", "2", "3", "4"], answer: 1, why: "The intersection contains elements common to both sets: {3, 4}. It has 2 elements.", topic: "Sets", difficulty: "foundation" },
  { q: "Find the midpoint of the line segment joining (2, 4) and (6, 8).", options: ["(3, 6)", "(4, 6)", "(4, 8)", "(8, 12)"], answer: 1, why: "The midpoint is ((2 + 6)/2, (4 + 8)/2) = (4, 6).", topic: "Coordinate geometry", difficulty: "intermediate" },
  { q: "Solve the inequality 3x + 2 < 14.", options: ["x < 4", "x > 4", "x < 6", "x > 6"], answer: 0, why: "Subtract 2 to get 3x < 12. Divide by positive 3, keeping the inequality direction: x < 4.", topic: "Algebraic inequalities", difficulty: "intermediate" },
  { q: "Five kilograms of rice cost Rs. 750. At the same unit price, what do eight kilograms cost?", options: ["Rs. 1,000", "Rs. 1,100", "Rs. 1,200", "Rs. 1,250"], answer: 2, why: "One kilogram costs 750 ÷ 5 = Rs. 150. Eight kilograms cost 8 × 150 = Rs. 1,200.", topic: "Direct proportion", difficulty: "foundation" },
  { q: "A data set contains 4, 7, 9, 13 and 17. What is its range?", options: ["9", "11", "13", "17"], answer: 2, why: "Range = largest value − smallest value = 17 − 4 = 13.", topic: "Statistics", difficulty: "foundation" },
  { q: "In a right-angled triangle, the side opposite a 30° angle is 5 cm and the hypotenuse is 10 cm. What is the sine of the 30° angle?", options: ["1/2", "√3/2", "1", "2"], answer: 0, why: "Sine is opposite ÷ hypotenuse = 5 ÷ 10 = 1/2.", topic: "Trigonometry", difficulty: "intermediate" },
  { q: "A student's savings were Rs. 2,500 in January and Rs. 4,000 in April. What was the percentage increase?", options: ["40%", "50%", "60%", "75%"], answer: 2, why: "The increase is Rs. 1,500. Percentage increase = 1,500 ÷ 2,500 × 100 = 60%.", topic: "Data interpretation", difficulty: "intermediate" },
  { q: "If 18% of a number is 54, what is the number?", options: ["240","270","300","320"], answer: 2, why: "Let the number be n. 0.18n = 54, so n = 54 ÷ 0.18 = 300.", topic: "Percentages", difficulty: "intermediate" },
  { q: "The ratio of red to blue counters is 3:5. If there are 64 counters, how many are blue?", options: ["24","32","40","48"], answer: 2, why: "There are 8 equal parts. Each part is 64 ÷ 8 = 8; blue counters = 5 × 8 = 40.", topic: "Ratios", difficulty: "foundation" },
  { q: "Express 0.45 as a percentage.", options: ["4.5%","45%","54%","450%"], answer: 1, why: "Multiply the decimal by 100: 0.45 × 100 = 45%.", topic: "Decimals and percentages", difficulty: "foundation" },
  { q: "Simplify: 7/8 − 1/4.", options: ["3/8","1/2","5/8","7/12"], answer: 2, why: "Convert 1/4 to 2/8. Then 7/8 − 2/8 = 5/8.", topic: "Fractions", difficulty: "foundation" },
  { q: "What is 2.4 multiplied by 0.5?", options: ["0.12","1.0","1.2","2.9"], answer: 2, why: "Multiplying by 0.5 is the same as taking half: 2.4 ÷ 2 = 1.2.", topic: "Decimals", difficulty: "foundation" },
  { q: "If 12 workers complete a job in 15 days at the same rate, how many days would 20 workers take?", options: ["6 days","9 days","12 days","25 days"], answer: 1, why: "The work is 12 × 15 = 180 worker-days. With 20 workers, 180 ÷ 20 = 9 days.", topic: "Work and time", difficulty: "intermediate" },
  { q: "An item marked at Rs. 1,500 is discounted by 20%. What is its sale price?", options: ["Rs. 1,050","Rs. 1,150","Rs. 1,200","Rs. 1,300"], answer: 2, why: "20% of 1,500 is 300. Sale price = 1,500 − 300 = Rs. 1,200.", topic: "Percentages", difficulty: "foundation" },
  { q: "Solve: x/3 + 4 = 10.", options: ["12","15","18","21"], answer: 2, why: "Subtract 4 to get x/3 = 6. Multiply both sides by 3: x = 18.", topic: "Algebra", difficulty: "foundation" },
  { q: "A rectangle has an area of 72 cm² and a length of 9 cm. What is its width?", options: ["6 cm","7 cm","8 cm","9 cm"], answer: 2, why: "Width = area ÷ length = 72 ÷ 9 = 8 cm.", topic: "Geometry", difficulty: "foundation" },
  { q: "A circle has a radius of 7 cm. Using π = 22/7, what is its circumference?", options: ["22 cm","44 cm","77 cm","154 cm"], answer: 1, why: "Circumference = 2πr = 2 × 22/7 × 7 = 44 cm.", topic: "Geometry", difficulty: "intermediate" },
  { q: "A fair six-sided die is rolled once. What is the probability of getting an even number?", options: ["1/6","1/3","1/2","2/3"], answer: 2, why: "The even outcomes are 2, 4 and 6: three of six equally likely outcomes, or 1/2.", topic: "Probability", difficulty: "foundation" },
  { q: "What is the highest common factor of 24 and 36?", options: ["6","8","12","18"], answer: 2, why: "The common factors include 1, 2, 3, 4, 6 and 12; the greatest is 12.", topic: "HCF and LCM", difficulty: "foundation" },
  { q: "What is the least common multiple of 8 and 12?", options: ["16","20","24","48"], answer: 2, why: "24 is the smallest positive number divisible by both 8 and 12.", topic: "HCF and LCM", difficulty: "foundation" },
  { q: "Find the mean of 6, 8, 10 and 16.", options: ["9","10","11","12"], answer: 1, why: "The sum is 40. Divide by the four values: 40 ÷ 4 = 10.", topic: "Statistics", difficulty: "foundation" },
  { q: "Convert 72 kilometres per hour to metres per second.", options: ["15 m/s","18 m/s","20 m/s","24 m/s"], answer: 2, why: "Multiply by 1,000/3,600: 72 × 5/18 = 20 m/s.", topic: "Speed, distance and time", difficulty: "intermediate" },
  { q: "Convert 2.5 kilometres into metres.", options: ["250 m","2,050 m","2,500 m","25,000 m"], answer: 2, why: "One kilometre equals 1,000 metres. Therefore 2.5 × 1,000 = 2,500 metres.", topic: "Measurement", difficulty: "foundation" },
  { q: "If 2⁵ = n, what is n?", options: ["10","16","25","32"], answer: 3, why: "2⁵ = 2 × 2 × 2 × 2 × 2 = 32.", topic: "Powers and roots", difficulty: "foundation" },
  { q: "What is the perimeter of a square with each side measuring 9 cm?", options: ["18 cm","27 cm","36 cm","81 cm"], answer: 2, why: "A square has four equal sides, so perimeter = 4 × 9 = 36 cm.", topic: "Geometry", difficulty: "foundation" },
  { q: "A trapezium has parallel sides of 8 cm and 12 cm and a height of 5 cm. Find its area.", options: ["40 cm²","45 cm²","50 cm²","60 cm²"], answer: 2, why: "Area = 1/2 × (sum of parallel sides) × height = 1/2 × 20 × 5 = 50 cm².", topic: "Geometry", difficulty: "intermediate" },
  { q: "What is the sum of the first five positive whole numbers?", options: ["10","12","15","20"], answer: 2, why: "1 + 2 + 3 + 4 + 5 = 15.", topic: "Arithmetic", difficulty: "foundation" },
  { q: "What is 25% of 640?", options: ["120","140","160","180"], answer: 2, why: "25% is one quarter. 640 ÷ 4 = 160.", topic: "Percentages", difficulty: "foundation" },
  { q: "A value of 200 increases by 15%. What is the new value?", options: ["215","225","230","240"], answer: 2, why: "15% of 200 is 30. Add it to the original value: 200 + 30 = 230.", topic: "Percentages", difficulty: "foundation" },
  { q: "The ratio of two numbers is 4:7 and their sum is 88. What is the smaller number?", options: ["24","32","40","56"], answer: 1, why: "There are 11 parts; each part is 88 ÷ 11 = 8. The smaller number is 4 × 8 = 32.", topic: "Ratios", difficulty: "intermediate" },
  { q: "Find the value of 9² − 8².", options: ["15","17","19","25"], answer: 1, why: "9² = 81 and 8² = 64. Their difference is 81 − 64 = 17.", topic: "Powers and roots", difficulty: "foundation" },
  { q: "Solve: 4x − 7 = 21.", options: ["5","6","7","8"], answer: 2, why: "Add 7 to both sides: 4x = 28. Divide by 4: x = 7.", topic: "Algebra", difficulty: "foundation" },

];
