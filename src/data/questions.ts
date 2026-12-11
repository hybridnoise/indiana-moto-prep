export type CategoryId =
  | 'indiana-laws'
  | 'gear-tclocs'
  | 'control-turning'
  | 'lane-space'
  | 'see-intersections'
  | 'crash-hazards'
  | 'mechanical-animals'
  | 'passengers-group'
  | 'alcohol-fatigue'
  | 'signals-trikes';

export type VisualType =
  | 'lane-positions'
  | 'intersection-car'
  | 'rain-tracks'
  | 'group-stagger'
  | 'brake-split'
  | 'hand-signals'
  | 'swerve-press';

export interface Question {
  id: string;
  category: CategoryId;
  question: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
  manualRef: string;
  isOfficialCheck?: boolean;
  isIndianaNumber?: boolean;
  visual?: VisualType;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'indiana-laws',
    name: 'Indiana Laws & Permits',
    shortName: 'IN Laws',
    description: 'BMV permit rules, age limits, skills exam & Ride Safe Indiana',
  },
  {
    id: 'gear-tclocs',
    name: 'Gear & T-CLOCS Pre-Ride',
    shortName: 'Gear & T-CLOCS',
    description: 'DOT helmets, face shields, protective gear & pre-ride checks',
  },
  {
    id: 'control-turning',
    name: 'Basic Control & Turning',
    shortName: 'Control',
    description: 'Slow-Look-Press-Roll, countersteering, braking & shifting',
  },
  {
    id: 'lane-space',
    name: 'Lane Position & Space',
    shortName: 'Lane & Space',
    description: 'Lane positions 1/2/3, 2-sec cushion, tailgaters & passing',
  },
  {
    id: 'see-intersections',
    name: 'SEE & Intersections',
    shortName: 'Intersections',
    description: 'Search-Evaluate-Execute, 12-sec lead & conspicuity',
  },
  {
    id: 'crash-hazards',
    name: 'Crash Avoidance & Surfaces',
    shortName: 'Hazards',
    description: 'Quick stops, swerving, rain, tracks, gravel & slippery roads',
  },
  {
    id: 'mechanical-animals',
    name: 'Mechanical & Animals',
    shortName: 'Emergencies',
    description: 'Flat tires, wobbles, stuck throttle, dogs & flying objects',
  },
  {
    id: 'passengers-group',
    name: 'Passengers, Cargo & Groups',
    shortName: 'Groups',
    description: 'Passenger posture, loading cargo & staggered group riding',
  },
  {
    id: 'alcohol-fatigue',
    name: 'Alcohol, Cannabis & Fatigue',
    shortName: 'Impairment',
    description: 'BAC, elimination rates, cannabis effects & rider fatigue',
  },
  {
    id: 'signals-trikes',
    name: 'Hand Signals & 3-Wheelers',
    shortName: 'Signals & 3W',
    description: 'Standard hand signals & three-wheel motorcycle operation',
  },
];

export const QUESTIONS: Question[] = [
  // ======================== INDIANA LAWS & PERMITS ========================
  {
    id: 'in-1',
    category: 'indiana-laws',
    question: 'While operating a motorcycle on an Indiana Motorcycle Learner’s Permit, which restrictions apply by law?',
    choices: [
      'Must wear a DOT-compliant helmet, ride only during daylight hours, and carry no passengers',
      'May ride at night if accompanied by a licensed rider, and may carry one adult passenger',
      'Helmet is optional if over 18, and daylight-only restriction applies only for the first 90 days',
      'No interstate riding, but night riding and passengers are allowed',
    ],
    answerIndex: 0,
    explanation:
      'Indiana law requires every Motorcycle Learner’s Permit holder (regardless of age) to hold a valid Indiana driver’s license, wear a DOT-compliant helmet (49 CFR 571.218), operate only during daylight hours, and carry NO passengers.',
    manualRef: 'Indiana BMV Manual — Motorcycle Learner’s Permit (p. iv–v)',
    isIndianaNumber: true,
  },
  {
    id: 'in-2',
    category: 'indiana-laws',
    question: 'How long is an Indiana Motorcycle Learner’s Permit valid, and how many times may it be renewed?',
    choices: [
      'Valid for 6 months; may be renewed twice',
      'Valid for 1 year; may be renewed only one time',
      'Valid for 2 years; may be renewed unlimited times',
      'Valid for 180 days; cannot be renewed',
    ],
    answerIndex: 1,
    explanation:
      'An Indiana Motorcycle Learner’s Permit is valid for one year and may only be renewed one time. If you do not earn your endorsement before the second permit expires, you must wait 1 year before applying for another permit.',
    manualRef: 'Indiana BMV Manual — Motorcycle Learner’s Permit (p. iv)',
    isIndianaNumber: true,
  },
  {
    id: 'in-3',
    category: 'indiana-laws',
    question: 'What minimum score is required to pass the Indiana BMV Motorcycle Knowledge Exam?',
    choices: ['70%', '75%', '80%', '85%'],
    answerIndex: 2,
    explanation:
      'You must score 80% or higher on the Indiana BMV Motorcycle Knowledge Exam to pass and obtain your Motorcycle Learner’s Permit.',
    manualRef: 'Indiana BMV / Ride Safe Indiana Exam Guidelines',
    isIndianaNumber: true,
  },
  {
    id: 'in-4',
    category: 'indiana-laws',
    question: 'How many attempts are allowed to pass the Indiana motorcycle skills exam, and what is the wait period after failing the third attempt?',
    choices: [
      '2 attempts; 30-day wait',
      '3 attempts (max 1 per business day); 2-month wait after the 3rd failed attempt',
      '3 attempts (unlimited per day); 6-month wait after the 3rd failed attempt',
      '5 attempts; 1-year wait',
    ],
    answerIndex: 1,
    explanation:
      'Only one skills exam may be attempted per business day. Applicants are allowed 3 attempts; after the 3rd failed attempt, you must wait 2 months from the date of the last failed exam.',
    manualRef: 'Indiana BMV Manual — Motorcycle Skills Exam (p. v)',
    isIndianaNumber: true,
  },
  {
    id: 'in-5',
    category: 'indiana-laws',
    question: 'Under Indiana law, what is the engine displacement dividing line between a Motor Driven Cycle and a Motorcycle?',
    choices: [
      '25 cubic centimeters (cc)',
      '50 cubic centimeters (cc)',
      '125 cubic centimeters (cc)',
      '250 cubic centimeters (cc)',
    ],
    answerIndex: 1,
    explanation:
      'A Motor Driven Cycle has a cylinder capacity NOT exceeding 50 cc. A Motorcycle has a cylinder capacity EXCEEDING 50 cc.',
    manualRef: 'Indiana BMV Manual — Motor Driven Cycle vs. Motorcycle (p. v)',
    isIndianaNumber: true,
  },
  {
    id: 'in-6',
    category: 'indiana-laws',
    question: 'How long are Ride Safe Indiana (RSI) motorcycle safety training completion documents valid for adding an endorsement at the BMV?',
    choices: ['90 days', '180 days', '1 year from date of issuance', '2 years from date of issuance'],
    answerIndex: 2,
    explanation:
      'Training course completion documents issued by an approved Ride Safe Indiana provider are valid for one year from the date of issuance.',
    manualRef: 'Indiana BMV Manual — Ride Safe Indiana Training (p. iv)',
    isIndianaNumber: true,
  },
  {
    id: 'in-7',
    category: 'indiana-laws',
    question: 'At what minimum age can an Indiana resident earn a motorcycle endorsement via the learner’s permit + skills exam route (without taking an approved driver ed + RSI course)?',
    choices: [
      '15 years and 180 days',
      '16 years old',
      '16 years and 270 days',
      '18 years old',
    ],
    answerIndex: 2,
    explanation:
      'You can get an endorsement at 16 if you complete both driver education and an approved RSI course; otherwise, the knowledge exam + learner’s permit + skills exam route requires being at least 16 years and 270 days old.',
    manualRef: 'Indiana BMV Manual — Motorcycle Endorsement (p. iv)',
    isIndianaNumber: true,
  },
  {
    id: 'in-8',
    category: 'indiana-laws',
    question: 'If an applicant for an Indiana motorcycle endorsement is under 18 years of age, what additional document is required?',
    choices: [
      'A notarized letter from their high school principal',
      'An Agreement of Financial Liability signed by a parent or guardian',
      'Proof of 50 hours of supervised night riding',
      'A separate commercial insurance bond',
    ],
    answerIndex: 1,
    explanation:
      'Applicants under 18 must have a parent or guardian sign an Agreement of Financial Liability in addition to meeting the vision and testing/course requirements.',
    manualRef: 'Indiana BMV Manual — Motorcycle Endorsement (p. iv, 66)',
  },

  // ======================== GEAR & T-CLOCS ========================
  {
    id: 'gear-1',
    category: 'gear-tclocs',
    question: 'A plastic shatter-resistant face shield:',
    choices: [
      'Is not necessary if you have a windshield.',
      'Only protects your eyes.',
      'Helps protect your whole face.',
      'Does not protect your face as well as goggles.',
    ],
    answerIndex: 2,
    explanation:
      'A plastic, impact-resistant face shield helps protect your whole face in a crash, whereas goggles only protect your eyes and most windshields do not protect your eyes from wind or debris.',
    manualRef: 'Manual — Test Yourself #1 (p. 2, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'gear-2',
    category: 'gear-tclocs',
    question: 'More than half of all motorcycle crashes:',
    choices: [
      'Occur at speeds greater than 35 mph.',
      'Happen at night.',
      'Are caused by worn tires.',
      'Involve riders who have less than five months of experience on their motorcycles.',
    ],
    answerIndex: 3,
    explanation:
      'More than half of all crashes involve riders with less than five months of experience on their motorcycles, and most happen on short trips in daylight at speeds under 30 mph.',
    manualRef: 'Manual — Test Yourself #2 (p. 7, Answer p. 44)',
    isOfficialCheck: true,
    isIndianaNumber: true,
  },
  {
    id: 'gear-3',
    category: 'gear-tclocs',
    question: 'Reflective clothing should:',
    choices: [
      'Be worn at night.',
      'Be worn during the day.',
      'Not be worn.',
      'Be worn day and night.',
    ],
    answerIndex: 3,
    explanation:
      'Bright and reflective clothing increases your visibility to other drivers both during the day and at night.',
    manualRef: 'Manual — Test Yourself #7 (p. 22, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'gear-4',
    category: 'gear-tclocs',
    question: 'Which type of helmet provides the MOST protection for your face and jaw?',
    choices: [
      'Half-shell helmet',
      'Three-quarter open-face helmet',
      'Full-face DOT-compliant helmet',
      'Novelty lightweight helmet',
    ],
    answerIndex: 2,
    explanation:
      'A full-face helmet that meets U.S. DOT standards (and ideally Snell/ECE) provides the greatest protection because it covers the chin, jaw, and entire face.',
    manualRef: 'Manual — Wear the Right Gear (p. 2)',
  },
  {
    id: 'gear-5',
    category: 'gear-tclocs',
    question: 'In the MSF T-CLOCS pre-ride inspection checklist, what does T-CLOCS stand for?',
    choices: [
      'Throttle, Clutch, Lights, Oil, Chain, Suspension',
      'Tires & Wheels, Controls, Lights & Electrics, Oil & Fluids, Chassis, Stands',
      'Transmission, Cables, Locks, Odometer, Mirrors, Seat',
      'Tread, Coolant, Levers, Optics, Calipers, Spokes',
    ],
    answerIndex: 1,
    explanation:
      'T-CLOCS stands for Tires & Wheels, Controls, Lights & Electrics, Oil & Other Fluids, Chassis, and Stands.',
    manualRef: 'Manual — T-CLOCS Pre-Ride Checklist (p. 53)',
  },
  {
    id: 'gear-6',
    category: 'gear-tclocs',
    question: 'What footwear is best for riding a motorcycle?',
    choices: [
      'Sneakers with thick laces tucked in',
      'Sturdy over-the-ankle boots with low heels and oil-resistant soles',
      'High-heeled cowboy boots to hook the footpegs',
      'Lightweight running shoes for better shifter feel',
    ],
    answerIndex: 1,
    explanation:
      'Sturdy over-the-ankle leather boots with low heels protect your ankles and feet, prevent heels from catching on rough surfaces, and keep laces tucked away from controls.',
    manualRef: 'Manual — Wear the Right Gear (p. 3)',
  },
  {
    id: 'gear-7',
    category: 'gear-tclocs',
    question: 'To be effective, eye or face protection must meet all of the following EXCEPT:',
    choices: [
      'Be free of scratches and resistant to penetration',
      'Give a clear view to either side and fasten securely',
      'Allow air to pass through to reduce fogging',
      'Be darkly tinted for both day and night riding',
    ],
    answerIndex: 3,
    explanation:
      'Tinted eye protection should NOT be worn at night or any time little light is available. Clear, scratch-free, shatter-resistant protection is required.',
    manualRef: 'Manual — Eye and Face Protection (p. 3)',
  },

  // ======================== BASIC CONTROL & TURNING ========================
  {
    id: 'ctrl-1',
    category: 'control-turning',
    question: 'When riding, you should:',
    choices: [
      'Turn your head and shoulders to look through turns.',
      'Keep your arms straight.',
      'Keep your knees away from the gas tank.',
      'Turn just your head and eyes to look where you are going.',
    ],
    answerIndex: 3,
    explanation:
      'Turn just your head—not your shoulders—and keep your eyes level with the horizon to look through the turn. Keep knees against the tank and arms slightly bent.',
    manualRef: 'Manual — Test Yourself #3 (p. 10, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'ctrl-2',
    category: 'control-turning',
    question: 'The FRONT brake supplies how much of the motorcycle’s potential stopping power?',
    choices: [
      'About 25%',
      'About 50%',
      'At least 70%',
      '100% of the stopping power',
    ],
    answerIndex: 2,
    explanation:
      'The front brake is more powerful than the rear brake and provides at least 70% (roughly three-quarters) of your total stopping power.',
    manualRef: 'Manual — Knowledge Test Sample #2 (p. 43, Answer p. 44)',
    isOfficialCheck: true,
    isIndianaNumber: true,
    visual: 'brake-split',
  },
  {
    id: 'ctrl-3',
    category: 'control-turning',
    question: 'What are the four steps for making a normal turn safely?',
    choices: [
      'Brake, Shift, Lean, Coast',
      'Slow, Look, Press, Roll',
      'Signal, Clutch, Lean, Brake',
      'Look, Accelerate, Lean, Brake',
    ],
    answerIndex: 1,
    explanation:
      'The four steps are: SLOW (reduce speed before the turn), LOOK (turn your head to look through the turn), PRESS (press the handgrip in the direction of the turn to lean), and ROLL (roll on the throttle to maintain/slightly increase speed and stabilize suspension).',
    manualRef: 'Manual — Turning (p. 9)',
  },
  {
    id: 'ctrl-4',
    category: 'control-turning',
    question: 'To make a motorcycle lean and turn to the RIGHT at normal riding speeds (countersteering), you should:',
    choices: [
      'Press forward on the left handgrip',
      'Press forward on the right handgrip',
      'Pull backward on the right handgrip',
      'Shift your body weight to the left footpeg',
    ],
    answerIndex: 1,
    explanation:
      'Press right, lean right, go right. Pressing forward on the right handgrip causes the motorcycle to lean and turn right.',
    manualRef: 'Manual — Turning / Press (p. 9)',
    visual: 'swerve-press',
  },
  {
    id: 'ctrl-5',
    category: 'control-turning',
    question: 'When should you complete most of your slowing and downshifting for a curve?',
    choices: [
      'Halfway through the curve',
      'Before entering the curve',
      'At the exit of the curve',
      'Only if the rear tire starts to slide',
    ],
    answerIndex: 1,
    explanation:
      'Reduce speed and downshift BEFORE entering the turn, then roll on the throttle smoothly through the turn to maintain stability.',
    manualRef: 'Manual — Turning & Shifting Gears (p. 9–10)',
  },
  {
    id: 'ctrl-6',
    category: 'control-turning',
    question: 'Where should your feet be positioned while riding?',
    choices: [
      'Pointing downward toward the pavement to catch yourself',
      'Resting firmly on the footpegs near the controls, toes pointing slightly upward/forward',
      'Dangling lightly off the pegs in city traffic',
      'Resting on the rear brake pedal at all times',
    ],
    answerIndex: 1,
    explanation:
      'Keep your feet firmly on the footrests near the controls. Do not drag your feet or point toes downward, as they can catch on the road surface.',
    manualRef: 'Manual — Body Position (p. 8)',
  },

  // ======================== LANE POSITION & SPACE CUSHION ========================
  {
    id: 'lane-1',
    category: 'lane-space',
    question: 'Usually, a good way to handle tailgaters is to:',
    choices: [
      'Change lanes and let them pass.',
      'Use your horn and make obscene gestures.',
      'Speed up to put distance between you and the tailgater.',
      'Ignore them.',
    ],
    answerIndex: 0,
    explanation:
      'The best way to handle a tailgater is to get them in front of you—change lanes and let them pass. If you cannot change lanes, slow down and open up extra space ahead of you.',
    manualRef: 'Manual — Test Yourself #4 (p. 14, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'lane-2',
    category: 'lane-space',
    question: 'Under normal riding conditions, what is the MINIMUM following distance you should maintain behind the vehicle ahead?',
    choices: ['1 second', '2 seconds', '4 seconds', '6 seconds'],
    answerIndex: 1,
    explanation:
      'Maintain a minimum 2-second following distance under normal conditions, and increase to 3–4+ seconds when conditions are less than ideal (rain, heavy traffic, night, or being tailgated).',
    manualRef: 'Manual — Following Distance (p. 13)',
    isIndianaNumber: true,
  },
  {
    id: 'lane-3',
    category: 'lane-space',
    question: 'Which statement about lane positions (1 = Left, 2 = Center, 3 = Right) is TRUE?',
    choices: [
      'Position 2 (Center) is always the safest because it is farthest from other cars.',
      'No single lane position is always best—choose the position that maximizes visibility and space cushion.',
      'Motorcycles must always ride in Position 3 (Right) near the shoulder.',
      'Position 1 (Left) should never be used on two-lane roads.',
    ],
    answerIndex: 1,
    explanation:
      'There is no single best lane position for all situations. Adjust between Left (1), Center (2), and Right (3) to see and be seen, avoid blind spots, avoid surface hazards, and keep an escape path.',
    manualRef: 'Manual — Lane Positions (p. 11–12)',
    visual: 'lane-positions',
  },
  {
    id: 'lane-4',
    category: 'lane-space',
    question: 'Why should you generally avoid riding in the center (Position 2) of a lane right at intersections or when it starts to rain?',
    choices: [
      'It is illegal in Indiana to ride in the center of a lane.',
      'Oil and grease drippings from cars collect in the center strip and become very slippery.',
      'Your headlight cannot be seen from the center of the lane.',
      'The pavement is always higher in the center.',
    ],
    answerIndex: 1,
    explanation:
      'Cars drip oil and fluids in the center of the lane—especially near intersections and toll booths—making the center strip slick, particularly when wet.',
    manualRef: 'Manual — Lane Positions (p. 12)',
    visual: 'lane-positions',
  },
  {
    id: 'lane-5',
    category: 'lane-space',
    question: 'When passing a line of parked cars on your right (with no oncoming traffic), which lane position is usually best?',
    choices: [
      'Position 3 (Right), close to the parked cars',
      'Position 1 (Left), away from opening doors and cars pulling out',
      'The shoulder',
      'Weaving between Position 2 and Position 3',
    ],
    answerIndex: 1,
    explanation:
      'Riding in the left portion of the lane (Position 1) gives you maximum space cushion away from opening doors, pedestrians stepping between cars, and vehicles pulling out.',
    manualRef: 'Manual — Passing Parked Cars (p. 15)',
    visual: 'lane-positions',
  },
  {
    id: 'lane-6',
    category: 'lane-space',
    question: 'When being passed from behind or by an oncoming vehicle, which lane position is generally safest?',
    choices: [
      'The center portion of the lane (Position 2)',
      'As close to the passing vehicle as possible',
      'The far edge of the shoulder',
      'Weaving side to side so they notice you',
    ],
    answerIndex: 0,
    explanation:
      'Stay in the center portion of your lane (Position 2). Moving too close to the passing vehicle risks collision/windblast; moving too far to the edge invites the driver to cut back in too soon.',
    manualRef: 'Manual — Being Passed (p. 14)',
  },
  {
    id: 'lane-7',
    category: 'lane-space',
    question: 'What is the rule regarding lane sharing with a car?',
    choices: [
      'Allowed at speeds under 25 mph',
      'Allowed if the lane is wide enough',
      'Never share a lane with a car—cars and motorcycles each need a full lane to operate safely',
      'Allowed only in construction zones',
    ],
    answerIndex: 2,
    explanation:
      'Never share a lane with a car. Riding between lanes of stopped or moving cars (lane splitting) leaves you vulnerable to opening doors, sudden lane changes, and zero escape path.',
    manualRef: 'Manual — Lane Sharing (p. 14)',
  },

  // ======================== SEE & INTERSECTIONS ========================
  {
    id: 'see-1',
    category: 'see-intersections',
    question: 'To reduce your reaction time, you should:',
    choices: [
      'Ride slower than the speed limit.',
      'Cover the clutch and the brakes.',
      'Shift into neutral when slowing.',
      'Pull in the clutch when turning.',
    ],
    answerIndex: 1,
    explanation:
      'Covering the clutch and brakes in high-risk areas (like intersections) reduces the time it takes to react if a hazard suddenly appears.',
    manualRef: 'Manual — Test Yourself #5 (p. 18, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'see-2',
    category: 'see-intersections',
    question: 'Making eye contact with other drivers:',
    choices: [
      'Is a good sign they see you.',
      'Is not worth the effort it takes.',
      'Doesn’t mean that the driver will yield.',
      'Guarantees you have the right of way.',
    ],
    answerIndex: 2,
    explanation:
      'Never rely on eye contact—drivers often look right at a motorcyclist and still fail to see them or fail to yield.',
    manualRef: 'Manual — Test Yourself #6 (p. 19, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'see-3',
    category: 'see-intersections',
    question: 'It is MOST important to flash your brake light when:',
    choices: [
      'Someone is following too closely.',
      'You will be slowing suddenly.',
      'There is a stop sign ahead.',
      'Your signals are not working.',
    ],
    answerIndex: 1,
    explanation:
      'Flashing your brake light before slowing—especially when slowing suddenly or where drivers may not expect it—alerts drivers behind you.',
    manualRef: 'Manual — Knowledge Test Sample #1 (p. 43, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'see-4',
    category: 'see-intersections',
    question: 'A car is waiting at a side street to enter the intersection ahead of you. It is best to:',
    choices: [
      'Make eye contact with the driver.',
      'Reduce speed and be ready to react.',
      'Maintain speed and position.',
      'Maintain speed and move right.',
    ],
    answerIndex: 1,
    explanation:
      'Intersections are the greatest conflict point for motorcyclists. Reduce speed, cover your controls, and be ready to react if the car pulls out.',
    manualRef: 'Manual — Knowledge Test Sample #5 (p. 43, Answer p. 44)',
    isOfficialCheck: true,
    visual: 'intersection-car',
  },
  {
    id: 'see-5',
    category: 'see-intersections',
    question: 'In the SEE strategy, what does SEE stand for, and how far ahead should you search?',
    choices: [
      'Stop, Evaluate, Escape — 4 seconds ahead',
      'Search, Evaluate, Execute — 12 seconds ahead',
      'Signal, Enter, Exit — 20 seconds ahead',
      'Scan, Evade, Emergency-brake — 6 seconds ahead',
    ],
    answerIndex: 1,
    explanation:
      'SEE stands for Search, Evaluate, Execute. Search aggressively at least 12 seconds ahead of your path of travel to spot hazards early.',
    manualRef: 'Manual — SEE Strategy (p. 15–16)',
    isIndianaNumber: true,
  },
  {
    id: 'see-6',
    category: 'see-intersections',
    question: 'What is the single biggest cause of crashes between motorcycles and cars at intersections?',
    choices: [
      'Motorcycles rear-ending stopped cars',
      'An oncoming car turning left in front of the motorcycle',
      'Cars backing out of driveways',
      'Malfunctioning traffic lights',
    ],
    answerIndex: 1,
    explanation:
      'The greatest potential for conflict is at intersections, and the most frequent scenario is an oncoming vehicle turning left in front of a motorcyclist.',
    manualRef: 'Manual — Intersections (p. 17)',
    visual: 'intersection-car',
  },
  {
    id: 'see-7',
    category: 'see-intersections',
    question: 'When riding at night, what does "Do not override your headlight" mean?',
    choices: [
      'Never use your high beam on highways.',
      'Do not ride so fast that your total stopping distance exceeds the distance your headlight illuminates.',
      'Keep your headlight aimed slightly downward.',
      'Always follow a car within 1 second to use its headlights.',
    ],
    answerIndex: 1,
    explanation:
      'Slow down at night so that you can stop within the distance illuminated by your headlight beam. Use your high beam whenever you are not following or meeting another vehicle.',
    manualRef: 'Manual — Night Riding (p. 22–23)',
  },

  // ======================== CRASH AVOIDANCE & HAZARDS ========================
  {
    id: 'haz-1',
    category: 'crash-hazards',
    question: 'The best way to stop quickly is to:',
    choices: [
      'Use the front brake only.',
      'Use the rear brake first.',
      'Throttle down and use the front brake.',
      'Use both brakes at the same time.',
    ],
    answerIndex: 3,
    explanation:
      'Apply both the front and rear brakes at the same time, firmly and progressively without locking either wheel, while keeping the motorcycle upright.',
    manualRef: 'Manual — Test Yourself #8 (p. 24, Answer p. 44)',
    isOfficialCheck: true,
    visual: 'brake-split',
  },
  {
    id: 'haz-2',
    category: 'crash-hazards',
    question: 'To swerve correctly around a sudden obstacle:',
    choices: [
      'Shift your weight quickly.',
      'Turn the handlebars quickly.',
      'Press the handgrip in the direction of the turn.',
      'Press the handgrip in the opposite direction of the turn.',
    ],
    answerIndex: 2,
    explanation:
      'Apply a small amount of pressure to the handgrip located on the side of your intended direction of escape (press left to swerve left, press right to swerve right), and separate braking from swerving.',
    manualRef: 'Manual — Knowledge Test Sample #3 (p. 43, Answer p. 44)',
    isOfficialCheck: true,
    visual: 'swerve-press',
  },
  {
    id: 'haz-3',
    category: 'crash-hazards',
    question: 'When it starts to rain, it is usually best to:',
    choices: [
      'Ride in the center of the lane.',
      'Pull off to the side until the rain stops.',
      'Ride in the tire tracks left by cars.',
      'Increase your speed.',
    ],
    answerIndex: 2,
    explanation:
      'Pavement is especially slippery right after it begins to rain. Ride in the tire tracks left by cars (often the left tire track is best) where oil has been washed away.',
    manualRef: 'Manual — Test Yourself #9 (p. 26, Answer p. 44)',
    isOfficialCheck: true,
    visual: 'rain-tracks',
  },
  {
    id: 'haz-4',
    category: 'crash-hazards',
    question: 'If you must both brake AND swerve to avoid a hazard, you should:',
    choices: [
      'Brake hard while swerving simultaneously',
      'Separate the two actions: brake BEFORE or AFTER swerving, never while swerving',
      'Use only the rear brake while swerving',
      'Pull in the clutch and coast through the swerve',
    ],
    answerIndex: 1,
    explanation:
      'Braking while swerving can easily cause the tires to lose traction and skid. Always separate braking from swerving.',
    manualRef: 'Manual — Swerving or Turning Quickly (p. 25)',
  },
  {
    id: 'haz-5',
    category: 'crash-hazards',
    question: 'If your front wheel locks while braking in a straight line, you should:',
    choices: [
      'Keep the front brake locked until you stop',
      'Release the front brake immediately, then reapply it smoothly',
      'Lean the motorcycle sharply to the right',
      'Apply more rear brake only',
    ],
    answerIndex: 1,
    explanation:
      'If the front wheel locks, release the front brake immediately so the wheel can roll again, then reapply it smoothly.',
    manualRef: 'Manual — Quick Stops (p. 24)',
  },
  {
    id: 'haz-6',
    category: 'crash-hazards',
    question: 'When crossing railroad tracks or pavement seams that run parallel to your path, you should cross at an angle of at least:',
    choices: ['10 degrees', '20 degrees', '45 degrees', '90 degrees only (never less)'],
    answerIndex: 2,
    explanation:
      'Move far enough away to cross parallel tracks or grooves at an angle of at least 45 degrees, then make a quick, sharp turn across so the tires do not get trapped.',
    manualRef: 'Manual — Tracks and Grooves (p. 27)',
    isIndianaNumber: true,
  },
  {
    id: 'haz-7',
    category: 'crash-hazards',
    question: 'When riding over an unavoidable obstacle (like a 2x4 or pothole), you should:',
    choices: [
      'Slow down as much as possible, approach at a 90° angle, rise slightly off the seat, and roll on the throttle slightly just before contact',
      'Brake hard right as the front tire hits the obstacle',
      'Approach at a shallow 15° angle while sitting heavily on the seat',
      'Coast with the clutch pulled in and front brake applied',
    ],
    answerIndex: 0,
    explanation:
      'Slow down before contact, approach as close to 90° as possible, rise slightly off the seat (weight on footpegs), and roll on a touch of throttle just before impact to lighten the front wheel.',
    manualRef: 'Manual — Uneven Surfaces and Obstacles (p. 27)',
  },

  // ======================== MECHANICAL & ANIMALS ========================
  {
    id: 'mech-1',
    category: 'mechanical-animals',
    question: 'If your motorcycle starts to wobble, you should:',
    choices: [
      'Accelerate out of the wobble.',
      'Use the brakes gradually.',
      'Grip the handlebars firmly and close the throttle gradually.',
      'Downshift immediately.',
    ],
    answerIndex: 2,
    explanation:
      'Do NOT try to accelerate out of a wobble and do NOT apply the brakes (which can make it worse). Grip the handlebars firmly without fighting it, close the throttle gradually, and move weight forward/down.',
    manualRef: 'Manual — Test Yourself #10 (p. 29, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'mech-2',
    category: 'mechanical-animals',
    question: 'If a tire goes flat while riding and you must stop, it is usually best to:',
    choices: [
      'Relax on the handgrips.',
      'Shift your weight toward the good tire.',
      'Brake on the good tire and steer to the side of the road.',
      'Use both brakes and stop quickly.',
    ],
    answerIndex: 2,
    explanation:
      'Hold the handgrips firmly, ease off the throttle, keep a straight course, and gradually apply the brake of the tire that is NOT flat while steering to the side of the road.',
    manualRef: 'Manual — Knowledge Test Sample #4 (p. 43, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'mech-3',
    category: 'mechanical-animals',
    question: 'If you are chased by a dog, you should:',
    choices: [
      'Kick it away.',
      'Stop until the animal loses interest.',
      'Swerve around the animal.',
      'Approach the animal slowly, then speed up.',
    ],
    answerIndex: 3,
    explanation:
      'Downshift and approach the dog slowly; as you get close, accelerate away and leave it behind. Never kick at a dog, as you can lose control.',
    manualRef: 'Manual — Test Yourself #11 (p. 30, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'mech-4',
    category: 'mechanical-animals',
    question: 'How does a FRONT tire failure typically feel compared to a REAR tire failure?',
    choices: [
      'Front flat feels "heavy" in the steering; rear flat makes the back of the bike weave/jerk side to side.',
      'Front flat makes the engine stall; rear flat makes steering lock.',
      'Both feel identical—you will always hear a loud pop first.',
      'Rear flat feels heavy in the handlebars; front flat has no effect on steering.',
    ],
    answerIndex: 0,
    explanation:
      'You will seldom hear a tire go flat. A front flat makes steering feel heavy; a rear flat makes the back of the motorcycle weave or jerk from side to side.',
    manualRef: 'Manual — Tire Failure (p. 28)',
  },
  {
    id: 'mech-5',
    category: 'mechanical-animals',
    question: 'If your throttle sticks and twisting it back and forth does not free it, what should you do immediately?',
    choices: [
      'Apply both brakes as hard as possible while leaving the engine running',
      'Operate the engine cut-off switch and pull in the clutch at the same time',
      'Shift into first gear',
      'Turn off the headlight',
    ],
    answerIndex: 1,
    explanation:
      'Immediately hit the engine cut-off (kill) switch AND pull in the clutch to remove power from the rear wheel, then safely pull off the road.',
    manualRef: 'Manual — Stuck Throttle (p. 29)',
  },

  // ======================== PASSENGERS, CARGO & GROUP RIDING ========================
  {
    id: 'grp-1',
    category: 'passengers-group',
    question: 'Passengers should:',
    choices: [
      'Lean as you lean.',
      'Hold on to the motorcycle seat.',
      'Sit as far back as possible.',
      'Never hold onto you.',
    ],
    answerIndex: 0,
    explanation:
      'Passengers should sit as far forward as possible without crowding you, hold firmly to your waist/hips/belt, keep feet on the pegs at all times, and lean as you lean.',
    manualRef: 'Manual — Test Yourself #12 (p. 32, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'grp-2',
    category: 'passengers-group',
    question: 'When riding in a group, inexperienced riders should position themselves:',
    choices: [
      'Just behind the leader.',
      'In front of the group.',
      'At the tail end of the group.',
      'Beside the leader.',
    ],
    answerIndex: 0,
    explanation:
      'Place inexperienced riders just behind the leader so they do not have to chase the pack, and experienced riders behind them can keep an eye on them.',
    manualRef: 'Manual — Test Yourself #13 (p. 34, Answer p. 44)',
    isOfficialCheck: true,
    visual: 'group-stagger',
  },
  {
    id: 'grp-3',
    category: 'passengers-group',
    question: 'In a staggered group riding formation, what is the recommended spacing?',
    choices: [
      'Side-by-side in pairs',
      '1 second behind the rider diagonally ahead, and 2 seconds behind the rider directly ahead in the same track',
      'Half a bike length apart',
      '5 seconds behind every rider',
    ],
    answerIndex: 1,
    explanation:
      'A staggered formation keeps the group close yet gives each rider an adequate space cushion: 1 second behind the leader diagonally, and 2 seconds behind the rider directly in front.',
    manualRef: 'Manual — Group Riding / Staggered Formation (p. 35)',
    isIndianaNumber: true,
    visual: 'group-stagger',
  },
  {
    id: 'grp-4',
    category: 'passengers-group',
    question: 'When should a motorcycle group switch from a staggered formation to a SINGLE-FILE formation?',
    choices: [
      'On straight interstate highways',
      'When riding through curves, turning, or entering/leaving a highway',
      'When stopped at a traffic light',
      'Whenever riding under 30 mph',
    ],
    answerIndex: 1,
    explanation:
      'Always switch to single-file formation when taking curves, making turns, or entering/leaving a highway so every rider has the full lane to choose their best path.',
    manualRef: 'Manual — Group Riding (p. 35)',
    visual: 'group-stagger',
  },
  {
    id: 'grp-5',
    category: 'passengers-group',
    question: 'Where should heavy cargo be packed on a motorcycle?',
    choices: [
      'High on the sissy bar behind the rear axle',
      'Low and as far forward as possible, over or in front of the rear axle, and evenly balanced side-to-side',
      'Strapped to the front forks/handlebars',
      'Mostly on the left side to offset the exhaust',
    ],
    answerIndex: 1,
    explanation:
      'Keep loads low, evenly distributed, and over or in front of the rear axle. Weight behind the rear axle lightens the front wheel and can cause dangerous wobbles.',
    manualRef: 'Manual — Carrying Loads (p. 33)',
  },
  {
    id: 'grp-6',
    category: 'passengers-group',
    question: 'What is the maximum recommended size for a single motorcycle riding group before splitting into smaller sub-groups?',
    choices: ['2 riders', '4 to 5 riders', '10 riders', '15 riders'],
    answerIndex: 1,
    explanation:
      'Keep the group small—4 or 5 riders is ideal. Larger groups should split into smaller sub-groups separated by a safe distance.',
    manualRef: 'Manual — Group Riding (p. 34)',
    isIndianaNumber: true,
  },

  // ======================== ALCOHOL, CANNABIS & FATIGUE ========================
  {
    id: 'alc-1',
    category: 'alcohol-fatigue',
    question: 'If you wait one hour per drink for the alcohol to be eliminated from your body before riding:',
    choices: [
      'You cannot be arrested for drinking and riding.',
      'Your riding skills will not be affected.',
      'Side effects from the drinking may still remain.',
      'You will be okay as long as you ride slowly.',
    ],
    answerIndex: 2,
    explanation:
      'Even if your body eliminates roughly one drink per hour, alcohol can still accumulate faster than it clears and side effects/impairment may remain.',
    manualRef: 'Manual — Test Yourself #14 (p. 40, Answer p. 44)',
    isOfficialCheck: true,
  },
  {
    id: 'alc-2',
    category: 'alcohol-fatigue',
    question: 'Which of the following contain roughly the SAME amount of alcohol (one standard drink)?',
    choices: [
      '12 oz of beer, 5 oz of wine, or 1.5 oz of 80-proof liquor',
      '16 oz of beer, 8 oz of wine, or 1 oz of liquor',
      '12 oz of beer, 12 oz of wine, or 3 oz of liquor',
      'Beer has half the alcohol of wine or liquor',
    ],
    answerIndex: 0,
    explanation:
      'A 12-ounce can of beer, a 5-ounce glass of wine, and a 1.5-ounce shot of 80-proof liquor all contain approximately the same amount of alcohol.',
    manualRef: 'Manual — Alcohol in the Body (p. 38–39)',
    isIndianaNumber: true,
  },
  {
    id: 'alc-3',
    category: 'alcohol-fatigue',
    question: 'In Indiana (and nationwide), what Blood Alcohol Concentration (BAC) is the legal intoxication limit for adult riders 21 and older?',
    choices: ['0.02%', '0.05%', '0.08%', '0.10%'],
    answerIndex: 2,
    explanation:
      'A BAC of 0.08% is the legal intoxication limit (and impairment of motorcycle balance and judgment begins well below 0.08%, often after the very first drink).',
    manualRef: 'Manual — Alcohol and the Law (p. 39)',
    isIndianaNumber: true,
  },
  {
    id: 'alc-4',
    category: 'alcohol-fatigue',
    question: 'What is the ONLY thing that reliably lowers your Blood Alcohol Concentration (BAC)?',
    choices: [
      'Black coffee and a cold shower',
      'Eating a heavy meal after drinking',
      'Time',
      'Fresh air while riding slowly',
    ],
    answerIndex: 2,
    explanation:
      'Only time eliminates alcohol from your body (at an average rate of roughly one drink per hour). Coffee, cold showers, and exercise do not sober you up.',
    manualRef: 'Manual — Alcohol in the Body (p. 39)',
  },
  {
    id: 'alc-5',
    category: 'alcohol-fatigue',
    question: 'To prevent rider fatigue on long trips, you should limit riding to about 6 hours per day and take a rest break at least every:',
    choices: [
      '4 hours or 250 miles',
      '2 hours or 100 miles',
      '5 hours or 300 miles',
      'Only when you feel drowsy',
    ],
    answerIndex: 1,
    explanation:
      'Riding a motorcycle is more tiring than driving a car. Take a rest break at least every 2 hours or 100 miles, and avoid artificial stimulants.',
    manualRef: 'Manual — Fatigue (p. 42)',
    isIndianaNumber: true,
  },

  // ======================== HAND SIGNALS & THREE-WHEELERS ========================
  {
    id: 'sig-1',
    category: 'signals-trikes',
    question: 'What does a motorcyclist’s LEFT arm extended straight out horizontally mean?',
    choices: ['Right turn', 'Left turn', 'Slow or stop', 'Hazard on the road'],
    answerIndex: 1,
    explanation:
      'Left arm straight out = Left turn. Left arm bent up at 90° = Right turn. Left arm bent down at 90° = Slow or stop.',
    manualRef: 'Manual — Hand Signals (p. 51)',
    visual: 'hand-signals',
  },
  {
    id: 'sig-2',
    category: 'signals-trikes',
    question: 'What does a motorcyclist’s LEFT arm bent UPWARD at a 90-degree angle mean?',
    choices: ['Left turn', 'Right turn', 'Slow or stop', 'Pass me'],
    answerIndex: 1,
    explanation:
      'Left arm bent upward at 90° signals a RIGHT turn (so your right hand can stay on the throttle and front brake).',
    manualRef: 'Manual — Hand Signals (p. 51)',
    visual: 'hand-signals',
  },
  {
    id: 'sig-3',
    category: 'signals-trikes',
    question: 'What does a motorcyclist’s LEFT arm bent DOWNWARD at a 90-degree angle with palm facing back mean?',
    choices: ['Left turn', 'Right turn', 'Slow or stop', 'Pulling into a gas station'],
    answerIndex: 2,
    explanation:
      'Left arm bent downward at 90° with palm facing backward signals that you are slowing or stopping.',
    manualRef: 'Manual — Hand Signals (p. 51)',
    visual: 'hand-signals',
  },
  {
    id: 'sig-4',
    category: 'signals-trikes',
    question: 'How does steering a three-wheel motorcycle (trike or sidecar) differ from steering a two-wheel motorcycle?',
    choices: [
      'Three-wheelers require even stronger countersteering.',
      'Three-wheelers do NOT lean—you steer directly in the direction you want to go, like a car.',
      'You must shift your weight to the outside of every turn.',
      'Three-wheelers cannot be driven on highways.',
    ],
    answerIndex: 1,
    explanation:
      'Three-wheel motorcycles do not lean like two-wheelers; you point the handlebars directly in the direction of the turn and must slow down more before curves to avoid tipping.',
    manualRef: 'Manual — Three-Wheel Supplement (p. 47)',
  },
];
