/* Workout plan data transcribed from Kris Gethin's Bodybuilding.com logs. */
const DTP10 = ["50", "40", "30", "20", "10", "10", "20", "30", "40", "50"];
const DTP5_DOWN = ["50", "40", "30", "20", "10"];
const DTP5_UP = ["10", "20", "30", "40", "50"];
const DTP10_RX = "1 set each of 50, 40, 30, 20, 10, 10, 20, 30, 40, 50 reps";

function ex(id, name, prescription, slots, extra) {
  return { id, name, prescription, slots, ...extra };
}

function cardio(id, prescription) {
  return ex(id, "Cardio", prescription, 1, { kind: "cardio" });
}

function twists(id, prescription) {
  return ex(id, "Twists", prescription, 0);
}

function dtp(id, name, labels, extra) {
  extra = extra || {};
  const prescription =
    extra.prescription ||
    (labels.length === 10 ? DTP10_RX : "1 set each of " + labels.join(", ") + " reps");
  return ex(id, name, prescription, labels.length, {
    group: extra.group,
    slotLabels: labels,
  });
}

const WEEKS = [
  {
    id: "week-1",
    label: "Week 1",
    days: [
      {
        id: "w1d1",
        title: "Day 1 · Legs",
        exercises: [
          ex("w1d1-cardio-1", "Cardio", "20 min", 1, { kind: "cardio" }),
          ex(
            "w1d1-leg-press",
            "Leg Press",
            "4–5 warm-up sets of 10–12 reps, 3 sets to failure in 12–20 reps",
            8,
          ),
          ex(
            "w1d1-hamstring-curl",
            "Hamstring Curl",
            "2 warm-up sets of 15 reps, 3 sets to failure in 12–15 reps",
            5,
          ),
          ex(
            "w1d1-lying-hamstring-curl",
            "Lying Hamstring Curl",
            "2 warm-up sets of 15 reps, 3 sets to failure in 12–15 reps",
            5,
          ),
          ex(
            "w1d1-leg-extensions",
            "Leg Extensions",
            "2 warm-up sets of 15–20 reps, 2 sets to failure in 15–20 reps",
            4,
          ),
          ex(
            "w1d1-hack-squat",
            "Hack Squat",
            "2 warm-up sets of 15–20 reps, 3 sets to failure in 20–30 reps",
            5,
          ),
          ex("w1d1-cardio-2", "Cardio", "20 min", 1, { kind: "cardio" }),
        ],
      },
      {
        id: "w1d2",
        title: "Day 2 · Chest / Triceps",
        exercises: [
          ex("w1d2-cardio-1", "Cardio", "20 minutes", 1, { kind: "cardio" }),
          ex(
            "w1d2-flat-db-press",
            "Flat Dumbbell Press",
            "3 warm-up sets of 6–10 reps; 3 sets to failure in 6–10 reps; 2 sets to failure in 6–10 reps",
            5,
          ),
          ex("w1d2-incline-flyes", "Incline Flyes", "2 sets to failure in 8–15 reps", 2),
          ex(
            "w1d2-straight-arm-pullover",
            "Straight Arm Pullover",
            "2 sets to failure in 10–12 reps",
            2,
          ),
          ex("w1d2-rope-extension", "Rope Extension", "3 sets to failure in 10–12 reps", 3),
          ex(
            "w1d2-lying-cable-extensions",
            "Lying Cable Extensions",
            "3 sets to failure in 10–12 reps",
            3,
          ),
          ex(
            "w1d2-oh-db-extension",
            "Overhead Dumbbell Extension",
            "3 sets to failure in 10–12 reps",
            3,
          ),
          ex("w1d2-cardio-2", "Cardio", "20 minutes", 1, { kind: "cardio" }),
        ],
      },
      {
        id: "w1d3",
        title: "Day 3 · Back / Biceps",
        exercises: [
          ex("w1d3-cardio-1", "Cardio", "20 minutes", 1, { kind: "cardio" }),
          ex(
            "w1d3-reverse-grip-pulldown",
            "Reverse Grip Pulldown",
            "1 warm-up set of 8–10 reps, 3 sets of 8–10 reps",
            4,
          ),
          ex(
            "w1d3-bent-over-bb-rows",
            "Bent Over Barbell Rows",
            "1 warm-up set of 8–10 reps, 3 sets of 10–12 reps",
            4,
          ),
          ex(
            "w1d3-hyperextension",
            "Hyperextension",
            "1 warm-up set of 10–12 reps, 2 sets of 10–12 reps",
            3,
          ),
          ex("w1d3-straight-arm-pulldown", "Straight Arm Pulldown", "7 sets of 10–15 reps", 7),
          ex(
            "w1d3-concentration-curls",
            "Concentration Curls",
            "2 warm-up sets of 12–15 reps, per arm; 3 sets of 12–15 reps, per arm",
            5,
          ),
          ex(
            "w1d3-alternating-db-curl",
            "Alternating Dumbbell Curl",
            "3 sets of 12–15 reps, per arm",
            3,
          ),
          ex("w1d3-cable-curls", "Cable Curls", "3 sets of 15–20 reps", 3),
          ex("w1d3-cardio-2", "Cardio", "20 minutes", 1, { kind: "cardio" }),
        ],
      },
      {
        id: "w1d4",
        title: "Day 4 · Shoulders / Calves / Abs",
        exercises: [
          ex("w1d4-cardio-1", "Cardio", "20 minutes", 1, { kind: "cardio" }),
          ex(
            "w1d4-military-press",
            "Military Press",
            "2 warm-up sets of 6–8 reps, 3 sets of 6–8 reps",
            5,
          ),
          ex(
            "w1d4-side-raises",
            "Side Raises",
            "1 warm-up set of 12–15 reps, 3 sets of 12–15 reps",
            4,
          ),
          ex("w1d4-upright-rows-21s", "Upright Rows 21s", "3 sets of 7, 7, 7 reps", 3),
          ex("w1d4-rear-delt-raises", "Rear Delt Raises", "7 sets of 12–15 reps", 7),
          ex("w1d4-weighted-situps", "Weighted Situps", "3 sets of 15–20 reps", 3, {
            group: "Superset",
          }),
          ex("w1d4-seated-calf", "Seated Calf Raises", "3 sets of 20 reps", 3, {
            group: "Superset",
          }),
          ex(
            "w1d4-standing-calf",
            "Standing Calf Raises",
            "3 sets of 18–20 reps, 1 foot at a time",
            3,
            { group: "Superset" },
          ),
          ex("w1d4-cardio-2", "20 min Cardio", "Walking", 1, { kind: "cardio" }),
        ],
      },
      {
        id: "w1d5",
        title: "Day 5 · Legs",
        exercises: [
          ex("w1d5-cardio-1", "Cardio", "20 minutes", 1, { kind: "cardio" }),
          ex("w1d5-leg-ext-a", "Leg Extensions", "2 sets of 30 reps", 2, { group: "Superset" }),
          ex("w1d5-ham-curl-a", "Hamstring Curls", "2 sets of 20 reps", 2, { group: "Superset" }),
          ex("w1d5-walking-lunges", "Walking Lunges", "3 sets of 40 steps", 3, {
            group: "Superset",
          }),
          ex("w1d5-standing-ham", "Standing Hamstring Curls", "3 sets of 15–20 reps", 3, {
            group: "Superset",
          }),
          ex("w1d5-leg-press", "Leg Press", "3 sets of 50 reps", 3),
          ex("w1d5-leg-ext-b", "Leg Extensions", "1 set of 30 reps", 1, {
            group: "Superset: Repeat Exercises 1",
          }),
          ex("w1d5-ham-curl-b", "Hamstring Curls", "1 set of 20 reps", 1, {
            group: "Superset: Repeat Exercises 1",
          }),
          ex("w1d5-cardio-2", "Cardio", "20 minutes", 1, { kind: "cardio" }),
        ],
      },
    ],
  },
  {
    id: "week-2",
    label: "Week 2",
    days: [
      {
        id: "w2d8",
        title: "Day 8 – Chest/Triceps",
        exercises: [
          cardio("w2d8-cardio-1", "20 minutes"),
          ex(
            "w2d8-flat-db-press",
            "Flat Dumbbell Press",
            "2 warm-up sets of 8–10 reps; 2 sets to failure in 6–8 reps",
            4,
          ),
          ex(
            "w2d8-flat-bench-flyes",
            "Flat Bench Flyes",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 8–10 reps; 1 drop set to failure",
            5,
          ),
          ex(
            "w2d8-incline-cable-flyes",
            "Incline Cable Flyes",
            "1 warm-up set of 8–10 reps; 2 sets to failure in 8–10 reps; 1 drop set to failure",
            4,
          ),
          ex(
            "w2d8-cable-crossovers",
            "Cable Crossovers",
            "1 warm-up set of 8–10 reps; 2 sets to failure in 8–10 reps; 1 drop set to failure",
            4,
          ),
          ex(
            "w2d8-tricep-cable-pushdowns",
            "Tricep Cable Pushdowns",
            "1 warm-up set of 8–10 reps; 2 sets to failure in 16–18 reps; 1 drop set to failure",
            4,
          ),
          ex(
            "w2d8-reverse-cable-pushdowns",
            "Reverse Cable Pushdowns",
            "1 warm-up set of 8–10 reps; 2 sets to failure in 16–18 reps; 1 drop set to failure",
            4,
          ),
          ex("w2d8-head-smackers", "Head Smackers", "3 sets of 7 reps", 3, { group: "Giant Set" }),
          ex("w2d8-skull-crushers", "Skull Crushers", "3 sets of 7 reps", 3, { group: "Giant Set" }),
          ex("w2d8-rockers", "Rockers", "3 sets of 7 reps", 3, { group: "Giant Set" }),
          cardio("w2d8-cardio-2", "20 minutes"),
        ],
      },
      {
        id: "w2d10",
        title: "Day 10 – Shoulders",
        exercises: [
          cardio("w2d10-cardio-1", "20 minutes"),
          ex(
            "w2d10-seated-smith-military",
            "Seated Smith Machine Military Press",
            "2 warm-up sets of 8–10 reps; 3 sets to failure in 6–8 reps",
            5,
          ),
          ex(
            "w2d10-one-arm-shoulder-press",
            "One Arm Shoulder Press Machine",
            "1 warm-up set of 8–10 reps; 2 sets to failure in 8–10 reps; 1 drop set to failure",
            4,
          ),
          ex(
            "w2d10-side-raises",
            "Side Raises",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 12–16 reps",
            4,
            { group: "Superset" },
          ),
          ex(
            "w2d10-side-raises-behind",
            "Side Raises Behind The Back",
            "3 sets to failure in 12–15 reps",
            3,
            { group: "Superset" },
          ),
          ex(
            "w2d10-db-shrugs",
            "Dumbbell Shrugs",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 12–20 reps",
            4,
          ),
          ex(
            "w2d10-rear-raises",
            "Rear Raises",
            "1 warm-up set of 8–10 reps; 7 sets of 12–16 reps",
            8,
          ),
          cardio("w2d10-cardio-2", "20 minutes"),
        ],
      },
      {
        id: "w2d11",
        title: "Day 11 – Calves And Abs",
        exercises: [
          cardio("w2d11-cardio-1", "20 minutes"),
          ex(
            "w2d11-standing-calf",
            "Standing Calf Raises",
            "2 warm-up sets of 8–10 reps; 4 sets to failure in 12–15 reps",
            6,
          ),
          ex("w2d11-donkey-calf", "Donkey Calf Raises", "4 sets to failure in 18–20 reps", 4),
          ex("w2d11-hanging-leg-raises", "Hanging Leg Raises", "3 sets to failure in 20 reps", 3),
          cardio("w2d11-cardio-2", "20 minutes"),
        ],
      },
      {
        id: "w2d12",
        title: "Day 12 – Back/Biceps",
        exercises: [
          cardio("w2d12-cardio-1", "20 minutes"),
          ex(
            "w2d12-reverse-grip-pulldown",
            "Reverse Grip Pulldown",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 8–10 reps",
            4,
          ),
          ex(
            "w2d12-wide-grip-lat",
            "Wide Grip Lat Pulldown",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 8–12 reps",
            4,
          ),
          ex(
            "w2d12-one-arm-db-row",
            "One Arm Dumbbell Row",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 8–12 reps",
            4,
          ),
          ex(
            "w2d12-rdl",
            "Romanian Deadlift",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 16 reps",
            4,
          ),
          ex(
            "w2d12-hammer-curl",
            "Hammer Dumbbell Curl",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 18–20 reps",
            4,
          ),
          ex(
            "w2d12-preacher-machine",
            "Preacher Machine Curl",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 14–16 reps",
            4,
          ),
          ex(
            "w2d12-ez-bar-curls",
            "E-Z Bar Curls",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 8–10 reps",
            4,
          ),
          cardio("w2d12-cardio-2", "20 minutes"),
        ],
      },
      {
        id: "w2d14",
        title: "Day 14 – Legs",
        exercises: [
          cardio("w2d14-cardio-1", "20 minutes"),
          ex(
            "w2d14-leg-ext",
            "Leg Extensions",
            "3 sets to failure in 20 full and partial reps",
            3,
            { group: "Superset" },
          ),
          ex("w2d14-seated-leg-curl", "Seated Leg Curl", "3 sets to failure in 12–15 reps", 3, {
            group: "Superset",
          }),
          ex("w2d14-hack-squat", "Hack Squat", "4 sets to failure in 50 reps", 4, {
            group: "Superset",
          }),
          ex("w2d14-standing-leg-curl", "Standing Leg Curl", "4 sets to failure in 18–20 reps", 4, {
            group: "Superset",
          }),
          cardio("w2d14-cardio-2", "20 minutes"),
        ],
      },
    ],
  },
  {
    id: "week-3",
    label: "Week 3",
    days: [
      {
        id: "w3d15",
        title: "Day 15 – Chest/Triceps",
        exercises: [
          cardio("w3d15-cardio-1", "20 minutes"),
          twists("w3d15-twists-1", "150 reps per side"),
          ex(
            "w3d15-flat-db-press",
            "Flat Dumbbell Press",
            "2 warm-up sets of 8–10 reps; 2 sets to failure in 6–8 reps",
            4,
          ),
          ex(
            "w3d15-straight-arm-pullovers",
            "Straight Arm Pullovers",
            "1 warm-up set of 8–10 reps; 2 sets to failure in 10–12 reps",
            3,
          ),
          ex(
            "w3d15-incline-flyes",
            "Incline Flyes",
            "2 sets to failure in 10–12 reps; 1 drop set to failure",
            3,
          ),
          ex(
            "w3d15-oh-tricep-ext",
            "Overhead Tricep Extensions",
            "1 set to failure in 12–15 reps; 2 drop sets to failure",
            3,
          ),
          ex("w3d15-dips", "Dips", "3 sets to failure in 12–15 reps", 3),
          ex(
            "w3d15-lying-db-ext",
            "Lying Dumbbell Extensions",
            "3 sets to failure in 10–12 reps",
            3,
            { group: "Superset" },
          ),
          ex("w3d15-narrow-pushups", "Narrow Pushups", "3 sets to failure", 3, { group: "Superset" }),
          ex("w3d15-bench-dips", "Bench Dips", "3 sets to failure in 12–15 reps", 3, {
            group: "Superset",
          }),
          cardio("w3d15-cardio-2", "20 minutes"),
          twists("w3d15-twists-2", "150 reps per side"),
        ],
      },
      {
        id: "w3d16",
        title: "Day 16 – Back/Biceps",
        exercises: [
          cardio("w3d16-cardio-1", "20 minutes"),
          twists("w3d16-twists-1", "1 set of 150 reps"),
          ex(
            "w3d16-reverse-grip-pulldown",
            "Reverse Grip Pulldown",
            "1 warm-up set of 10–12 reps; 3 sets to failure in 10–12 reps",
            4,
          ),
          ex("w3d16-lat-pulldown", "Lat Pulldown", "3 sets to failure in 12–15 reps", 3),
          ex("w3d16-db-row", "Dumbbell Row", "3 sets to failure in 15–17 reps", 3),
          ex(
            "w3d16-close-grip-pullups",
            "Close Grip Pullups With Legs Elevated",
            "3 sets to failure in 10–12 reps",
            3,
          ),
          ex(
            "w3d16-alt-db-curls",
            "Alternating Dumbbell Curls",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 12–14 reps",
            4,
          ),
          ex(
            "w3d16-preacher-db-curls",
            "Preacher Dumbbell Curls",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 12–14 reps",
            4,
          ),
          ex("w3d16-spider-curls", "Spider Curls", "3 sets to failure in 15–20 reps", 3),
          cardio("w3d16-cardio-2", "20 minutes"),
          twists("w3d16-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w3d19",
        title: "Day 19 – Shoulders/Calves/Abs",
        exercises: [
          cardio("w3d19-cardio-1", "20 minutes"),
          twists("w3d19-twists-1", "1 set of 150 reps"),
          ex(
            "w3d19-db-side-raises",
            "Dumbbell Side Raises",
            "3 sets to failure in 15–17 reps",
            3,
            { group: "Superset" },
          ),
          ex(
            "w3d19-front-db-raises",
            "Front Dumbbell Raises",
            "3 sets to failure in 15–17 reps",
            3,
            { group: "Superset" },
          ),
          ex(
            "w3d19-machine-shoulder-press",
            "Machine Shoulder Press",
            "1 warm-up set of 8–10 reps; 3 sets to failure in 15–17 reps",
            4,
          ),
          ex("w3d19-rear-delt-raises", "Rear Delt Raises", "7 sets to failure in 12–15 reps", 7),
          ex(
            "w3d19-standing-calf",
            "Standing Calf Raises",
            "1 warm-up set of 8–10 reps; 5 sets to failure in 20 reps",
            6,
          ),
          ex("w3d19-situps", "Sit-Ups", "3 sets to failure", 3),
          cardio("w3d19-cardio-2", "20 minutes"),
          twists("w3d19-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w3d20",
        title: "Day 20 – Legs",
        exercises: [
          cardio("w3d20-cardio-1", "20 minutes"),
          twists("w3d20-twists-1", "1 set of 150 reps"),
          ex(
            "w3d20-leg-ext",
            "Leg Extensions",
            "2 warm-up sets of 8–10 reps; 1 drop set of 100 total reps",
            3,
          ),
          ex(
            "w3d20-leg-press",
            "Leg Press",
            "2 warm-up sets of 8–10 reps; 3 rest-pause sets of 30 reps",
            5,
          ),
          ex(
            "w3d20-standing-ham",
            "Standing Hamstring Curls",
            "1 warm-up set of 8–10 reps; 3 sets of 20 reps",
            4,
          ),
          ex(
            "w3d20-hack-squats",
            "Hack Squats",
            "2 warm-up sets of 8–10 reps; 3 rest-pause sets of 30 reps",
            5,
          ),
          cardio("w3d20-cardio-2", "20 minutes"),
          twists("w3d20-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-4",
    label: "Week 4",
    days: [
      {
        id: "w4d23",
        title: "Day 23 – Back/Biceps",
        exercises: [
          cardio("w4d23-cardio-1", "20 minutes"),
          twists("w4d23-twists-1", "1 set of 150 reps"),
          ex(
            "w4d23-reverse-grip-hammer",
            "Reverse Grip Hammer Pulldowns",
            "2 warm-up sets of 8–10 reps; 3 sets of 10–12 reps",
            5,
          ),
          ex(
            "w4d23-bent-over-bb-rows",
            "Bent Over Barbell Rows",
            "1 warm-up set of 8–10 reps; 3 sets of 10–12 reps",
            4,
          ),
          ex(
            "w4d23-single-arm-rows",
            "Single-Arm Rows",
            "1 warm-up set of 8–10 reps; 2 sets of 10–12 reps",
            3,
          ),
          ex(
            "w4d23-reverse-grip-pulldowns",
            "Reverse Grip Pulldowns",
            "1 warm-up set of 8–10 reps; 3 sets of 10–12 reps",
            4,
          ),
          ex(
            "w4d23-preacher-curls",
            "Preacher Curls",
            "1 warm-up set of 8–10 reps; 4 triple drop sets of 12, 12, 12 reps",
            5,
          ),
          ex("w4d23-ez-bar-curls", "EZ Bar Curls", "4 triple drop sets of 12, 12, 12 reps", 4),
          cardio("w4d23-cardio-2", "20 minutes"),
          twists("w4d23-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w4d24",
        title: "Day 24 – Shoulder",
        exercises: [
          cardio("w4d24-cardio-1", "20 minutes"),
          twists("w4d24-twists-1", "1 set of 150 reps"),
          ex(
            "w4d24-side-lateral",
            "Side Lateral Raise",
            "2 warm-up sets of 8–10 reps; 3 triple drop sets of 10, 10, 10 reps",
            5,
          ),
          ex(
            "w4d24-shoulder-press",
            "Shoulder Press",
            "1 warm-up set of 8–10 reps; 3 triple drop sets of 10, 10, 10 reps",
            4,
          ),
          ex("w4d24-rear-delt", "Rear Delt Raise", "1 set of 12 reps, 20 partial reps", 1),
          cardio("w4d24-cardio-2", "20 minutes"),
          twists("w4d24-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w4d25",
        title: "Day 25 – Chest",
        exercises: [
          cardio("w4d25-cardio-1", "20 minutes"),
          twists("w4d25-twists-1", "1 set of 150 reps"),
          ex(
            "w4d25-pec-deck",
            "Pec Deck",
            "2 warm-up sets of 8–10 reps; 3 triple drop sets of 12, 12, 12 reps",
            5,
          ),
          ex("w4d25-machine-press", "Machine Press", "3 triple drop sets of 12, 12, 12 reps", 3),
          ex(
            "w4d25-incline-db-flyes",
            "Incline Dumbbell Flyes",
            "3 triple drop sets of 12, 12, 12 reps",
            3,
          ),
          cardio("w4d25-cardio-2", "20 minutes"),
          twists("w4d25-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w4d28",
        title: "Day 28 – Leg",
        exercises: [
          cardio("w4d28-cardio-1", "20 minutes"),
          twists("w4d28-twists-1", "1 set of 150 reps"),
          ex(
            "w4d28-leg-press",
            "Leg Press",
            "3 sets of 85 reps (20 reps feet at bottom of plate; 20 reps after moving feet 1 inch up; 20 reps after moving feet 1 inch up; 25 reps feet at top of plate)",
            3,
            { group: "Superset" },
          ),
          ex("w4d28-squats", "Squats", "3 sets of 20 reps", 3, { group: "Superset" }),
          ex(
            "w4d28-leg-ext",
            "Leg Extensions",
            "3 triple drop sets of 12–15 reps; 1 burnout set with partial reps",
            4,
          ),
          cardio("w4d28-cardio-2", "20 minutes"),
          twists("w4d28-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-5",
    label: "Week 5",
    days: [
      {
        id: "w5d29",
        title: "Day 29 – Triceps/Calves/Abs",
        exercises: [
          cardio("w5d29-cardio-1", "20 minutes"),
          twists("w5d29-twists-1", "1 set of 150 reps"),
          ex(
            "w5d29-v-handle-cable",
            "V-Handle Cable Extensions",
            "1 warm-up set; 3 triple drop sets of 15, 15, 15 reps",
            4,
          ),
          ex(
            "w5d29-close-grip-bench",
            "Close Grip Bench Press",
            "2 warm-up sets; 3 triple drop sets of 12, 12, 12 reps",
            5,
          ),
          ex(
            "w5d29-oh-rope-ext",
            "Overhead Rope Extensions",
            "2 warm-up sets; 3 triple drop sets of 10, 10, 10 reps",
            5,
          ),
          ex("w5d29-standing-calf", "Standing Calf Raises", "7 sets of 20 reps", 7),
          ex("w5d29-weighted-situps", "Weighted Sit-Ups", "1 warm-up set; 3 sets of 10–12 reps", 4),
          ex("w5d29-hanging-leg-raises", "Hanging Leg Raises", "2 sets of 15–17 reps", 2),
          cardio("w5d29-cardio-2", "20 minutes"),
          twists("w5d29-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w5d32",
        title: "Day 32 – Shoulders",
        exercises: [
          cardio("w5d32-cardio-1", "20 minutes"),
          twists("w5d32-twists-1", "1 set of 150 reps"),
          ex(
            "w5d32-smith-shoulder-press",
            "Smith Machine Shoulder Press",
            "2 warm-up sets; 3 sets of 10 reps",
            5,
          ),
          ex(
            "w5d32-smith-behind-neck",
            "Smith Machine Shoulder Press Behind The Neck",
            "1 set of 8 reps; 1 drop set of 8, 10 reps",
            2,
          ),
          ex(
            "w5d32-machine-side-lateral",
            "Machine Side Lateral Raises",
            "4 drop sets of 10, 10 reps",
            4,
          ),
          ex("w5d32-smith-shrugs", "Smith Machine Shrugs", "1 warm-up set; 3 sets of 18–20 reps", 4),
          ex(
            "w5d32-machine-rear-raises",
            "Machine Rear Raises",
            "7 sets of 15 reps and partial reps until failure",
            7,
          ),
          cardio("w5d32-cardio-2", "25 minutes"),
          twists("w5d32-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w5d33",
        title: "Day 33 – Chest/Triceps",
        exercises: [
          cardio("w5d33-cardio-1", "25 minutes"),
          twists("w5d33-twists-1", "1 set of 150 reps"),
          ex("w5d33-flat-db-press", "Flat Dumbbell Press", "2 warm-up sets; 3 sets of 6–8 reps", 5),
          ex(
            "w5d33-incline-db-press",
            "Incline Dumbbell Press",
            "2 warm-up sets; 2 sets of 6–8 reps; 1 triple drop set of 10, 10, 10 reps",
            5,
          ),
          ex("w5d33-peck-deck", "Peck Deck Flyes", "2 warm-up sets; 3 drop sets of 8, 8 reps", 5),
          ex(
            "w5d33-tricep-pushdown-rope",
            "Tricep Pushdown Rope",
            "2 warm-up sets; 3 drop sets of 10–12 reps",
            5,
          ),
          ex(
            "w5d33-oh-tricep-ext",
            "Overhead Tricep Extensions",
            "2 warm-up sets; 3 drop sets of 10–12 reps",
            5,
          ),
          ex(
            "w5d33-smith-close-grip",
            "Smith Machine Close Grip Bench Press",
            "2 warm-up sets; 2 sets of 12 reps; 1 set of 12 reps and partial reps until failure",
            5,
          ),
          cardio("w5d33-cardio-2", "25 minutes"),
          twists("w5d33-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w5d34",
        title: "Day 34 – Legs",
        exercises: [
          cardio("w5d34-cardio-1", "25 minutes"),
          twists("w5d34-twists-1", "1 set of 150 reps"),
          ex(
            "w5d34-single-leg-ham",
            "Single Leg Hamstring Curls",
            "2 warm-up sets of 8–10 reps; 4 drop sets of 10–12 reps",
            6,
          ),
          ex(
            "w5d34-stiff-leg-dl",
            "Stiff-Legged Deadlift",
            "2 warm-up sets of 8–10 reps; 2 sets of 16–18 reps",
            4,
          ),
          ex(
            "w5d34-leg-press",
            "Leg Press",
            "2 warm-up sets of 8–10 reps; 2 sets of 20 reps to failure",
            4,
          ),
          ex(
            "w5d34-leg-ext",
            "Leg Extensions",
            "2 warm-up sets of 8–10 reps; 3 triple drop sets of 16–20 reps",
            5,
          ),
          ex(
            "w5d34-seated-ham",
            "Seated Hamstring Curls",
            "1 warm-up set of 8–10 reps; 3 drop sets of 16, 16 reps",
            4,
            { group: "Superset" },
          ),
          ex(
            "w5d34-standing-calf-press",
            "Standing Calf Press",
            "1 warm-up set of 8–10 reps; 3 drop sets of 20 reps",
            4,
            { group: "Superset" },
          ),
          cardio("w5d34-cardio-2", "25 minutes"),
          twists("w5d34-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w5d35",
        title: "Day 35 – Back/Biceps/Abs",
        exercises: [
          cardio("w5d35-cardio-1", "25 minutes"),
          twists("w5d35-twists-1", "1 set of 150 reps"),
          ex("w5d35-chins", "Chins", "3 sets of 16–20 reps", 3, { group: "Giant Set" }),
          ex("w5d35-behind-neck-pulldowns", "Behind The Neck Pulldowns", "3 sets of 6–10 reps", 3, {
            group: "Giant Set",
          }),
          ex("w5d35-cable-rows", "Cable Rows", "3 drop sets of 8–10 reps", 3, { group: "Giant Set" }),
          ex("w5d35-bent-over-row", "Bent Over Row", "3 sets of 12 reps", 3, { group: "Superset" }),
          ex("w5d35-hyperextensions", "Hyperextensions", "3 drop sets of 12, 12 reps", 3, {
            group: "Superset",
          }),
          ex(
            "w5d35-alt-db-curls",
            "Alternating Dumbbell Curls",
            "1 set of 20 reps; 2 sets of 8 reps",
            3,
            { group: "Superset" },
          ),
          ex("w5d35-crossover-curls", "Crossover Curls", "3 drop sets of 8, 8 reps", 3, {
            group: "Superset",
          }),
          ex("w5d35-lying-bicep-curls", "Lying Bicep Curls", "3 drop sets of 20, 20 reps", 3),
          ex("w5d35-weighted-situps", "Weighted Sit-Ups", "3 sets of 10–15 reps", 3),
          cardio("w5d35-cardio-2", "25 minutes"),
          twists("w5d35-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-6",
    label: "Week 6",
    days: [
      {
        id: "w6d38",
        title: "Day 38 – Shoulders/Calves",
        exercises: [
          cardio("w6d38-cardio-1", "25 minutes"),
          twists("w6d38-twists-1", "1 set of 150 reps"),
          ex(
            "w6d38-side-raises",
            "Side Raises",
            "2 warm-up sets of 8–10 reps; 3 triple drop sets of 10–12 reps",
            5,
            { group: "Superset" },
          ),
          ex(
            "w6d38-front-plate-raises",
            "Front Plate Raises",
            "1 warm-up set of 8–10 reps; 3 sets of 10–12 reps",
            4,
            { group: "Superset" },
          ),
          ex(
            "w6d38-military-press",
            "Military Press",
            "2 warm-up sets of 8–10 reps; 3 triple drop sets of 8–10 reps",
            5,
            { group: "Superset" },
          ),
          ex(
            "w6d38-rear-raises",
            "Rear Raises",
            "2 warm-up sets of 8–10 reps; 3 sets of 10–12 reps",
            5,
            { group: "Superset" },
          ),
          ex("w6d38-db-shrugs", "Dumbbell Shrugs", "3 sets of 18–20 reps", 3),
          ex("w6d38-seated-calf", "Seated Calf Raises", "2 triple drop sets of 10–12 reps", 2, {
            group: "Superset",
          }),
          ex("w6d38-standing-calf", "Standing Calf Raises", "2 sets to failure", 2, {
            group: "Superset",
          }),
          cardio("w6d38-cardio-2", "25 minutes"),
          twists("w6d38-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w6d39",
        title: "Day 39 – Chest/Triceps/Abs",
        exercises: [
          cardio("w6d39-cardio-1", "25 minutes"),
          twists("w6d39-twists-1", "1 set of 150 reps"),
          ex(
            "w6d39-db-press",
            "Dumbbell Press",
            "5 warm-up sets of 8–10 reps; 2 sets of 6–8 reps",
            7,
          ),
          ex(
            "w6d39-decline-bench",
            "Decline Bench Press",
            "2 warm-up sets of 8–10 reps; 1 triple drop set of 6–8 reps",
            3,
          ),
          ex(
            "w6d39-incline-db-flyes",
            "Incline Dumbbell Flyes",
            "1 warm-up set of 8–10 reps; 1 double drop set of 10 reps; 1 drop set of 8–10 reps",
            3,
          ),
          ex(
            "w6d39-cable-crossovers",
            "Cable Crossovers",
            "2 sets of 10–12 reps; 1 drop set of 10–12 reps",
            3,
          ),
          ex("w6d39-lying-tricep-ext", "Lying Tricep Extensions", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex("w6d39-lying-pullovers", "Lying Pullovers", "3 sets of 8–10 reps", 3, {
            group: "Superset",
          }),
          ex(
            "w6d39-oh-db-ext",
            "Overhead Dumbbell Extension",
            "2 warm-up sets of 8–10 reps; 3 sets of 10–12 reps",
            5,
          ),
          ex(
            "w6d39-bench-dips",
            "Bench Dips",
            "3 drop sets of 10–12 reps, partial reps until failure",
            3,
          ),
          ex("w6d39-incline-reverse-crunch", "Incline Reverse Crunch", "3 sets of 12–15 reps", 3),
          cardio("w6d39-cardio-2", "25 minutes"),
          twists("w6d39-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w6d40",
        title: "Day 40 – Legs",
        exercises: [
          cardio("w6d40-cardio-1", "25 minutes"),
          twists("w6d40-twists-1", "1 set of 150 reps"),
          ex("w6d40-leg-press", "Leg Press", "3 sets of 22–25 reps", 3, { group: "Superset" }),
          ex("w6d40-squats", "Squats", "3 sets of 8–10 reps", 3, { group: "Superset" }),
          ex("w6d40-seated-leg-curl", "Seated Leg Curl", "3 sets of 18–20 reps", 3, {
            group: "Superset",
          }),
          ex(
            "w6d40-standing-leg-curl",
            "Standing Leg Curl",
            "3 sets of 8–10 slow reps followed by 10 quick reps",
            3,
            { group: "Superset" },
          ),
          ex("w6d40-hack-squats", "Hack Squats", "3 sets of 20–30 reps", 3),
          ex(
            "w6d40-unilateral-leg-ext",
            "Unilateral Leg Extension",
            "1 set of 20 reps; 1 set of 10 reps; 1 set of 5 reps",
            3,
            { group: "Superset" },
          ),
          cardio("w6d40-cardio-2", "25 minutes"),
          twists("w6d40-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w6d42",
        title: "Day 42 – Back/Biceps",
        exercises: [
          cardio("w6d42-cardio-1", "25 minutes"),
          twists("w6d42-twists-1", "1 set of 150 reps"),
          ex(
            "w6d42-reverse-grip-hammer",
            "Reverse Grip Hammer Pulldowns",
            "2 warm-up sets of 8–10 reps; 3 sets of 8–10 reps",
            5,
          ),
          ex(
            "w6d42-single-arm-rows",
            "Single Arm Rows",
            "2 warm-up sets of 8–10 reps; 3 sets of 12–15 reps",
            5,
          ),
          ex(
            "w6d42-bent-over-rows",
            "Bent Over Rows",
            "2 warm-up sets of 8–10 reps; 3 sets of 10–12 reps",
            5,
          ),
          ex("w6d42-reverse-grip-pulldowns", "Reverse Grip Pulldowns", "3 sets of 12–15 reps", 3),
          ex(
            "w6d42-spider-curls",
            "Spider Curls",
            "1 warm-up set of 8–10 reps; 3 sets of 8–10 reps",
            4,
          ),
          ex(
            "w6d42-concentration-curls",
            "Concentration Curls",
            "1 warm-up set of 8–10 reps; 3 sets of 12–15 reps",
            4,
          ),
          ex("w6d42-machine-preacher", "Machine Preacher Curls", "7 sets of 10–15 reps", 7),
          cardio("w6d42-cardio-2", "25 minutes"),
          twists("w6d42-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-7",
    label: "Week 7",
    days: [
      {
        id: "w7d43",
        title: "Day 43 – Shoulders/Calves",
        exercises: [
          cardio("w7d43-cardio-1", "25 minutes"),
          twists("w7d43-twists-1", "1 set of 150 reps"),
          ex(
            "w7d43-db-shoulder-press",
            "Dumbbell Shoulder Press",
            "2 warm-up sets of 8–10 reps; 2 sets of 6–10 reps",
            4,
          ),
          ex("w7d43-side-raises", "Side Raises", "3 sets of 10–12 reps", 3),
          ex("w7d43-front-raises", "Front Raises", "3 sets of 10–12 reps", 3),
          ex(
            "w7d43-cable-side-raises",
            "Cable Side Raises",
            "3 sets of 8–10 reps and 3 negative reps",
            3,
          ),
          ex("w7d43-wide-upright-row", "Wide Grip Upright Row", "7 sets of 15 reps", 7),
          ex(
            "w7d43-calf-raises-leg-press",
            "Calf Raises on Leg Press Machine",
            "3 sets of 20 reps",
            3,
            { group: "Superset" },
          ),
          ex("w7d43-modified-crunches", "Modified Crunches", "3 sets of 20–30 reps", 3, {
            group: "Superset",
          }),
          cardio("w7d43-cardio-2", "25 minutes"),
          twists("w7d43-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w7d45",
        title: "Day 45 – Chest/Triceps",
        exercises: [
          cardio("w7d45-cardio-1", "25 minutes"),
          twists("w7d45-twists-1", "1 set of 150 reps"),
          ex(
            "w7d45-incline-flyes",
            "Incline Flyes",
            "2 warm-up sets of 8–10 reps; 2 sets of 10–12 reps",
            4,
          ),
          ex("w7d45-flat-machine-press", "Flat Machine Press", "2 sets of 12–15 reps", 2),
          ex("w7d45-modified-pushup", "Modified Push-Up", "2 sets of 10 reps", 2),
          ex("w7d45-machine-dips", "Machine Dips", "3 sets of 10–12 reps", 3),
          ex("w7d45-oh-rope-ext", "Overhead Rope Extension", "3 sets of 12–15 reps", 3),
          ex("w7d45-cable-pushdowns", "Cable Pushdowns", "2 sets of 10–12 reps", 2),
          cardio("w7d45-cardio-2", "25 minutes"),
          twists("w7d45-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w7d46",
        title: "Day 46 – Leg",
        exercises: [
          cardio("w7d46-cardio-1", "25 minutes"),
          twists("w7d46-twists-1", "1 set of 150 reps"),
          ex(
            "w7d46-leg-ext",
            "Leg Extensions",
            "2 warm-up sets of 8–10 reps; 3 sets of 20 “One And A Half” reps",
            5,
          ),
          ex(
            "w7d46-partial-leg-ext",
            "Partial Leg Extensions",
            "2 sets of 50 reps (dropping weight every 10 reps)",
            2,
          ),
          ex(
            "w7d46-leg-press",
            "Leg Press",
            "2 sets of 60 reps (adjust feet position every 20 reps)",
            2,
          ),
          ex(
            "w7d46-walking-lunges",
            "Walking Lunges",
            "1 warm-up set of 8–10 reps; 2 sets to failure",
            3,
          ),
          ex("w7d46-machine-stiff-leg", "Machine Stiff-Leg Deadlift", "3 sets of 12–15 reps", 3),
          cardio("w7d46-cardio-2", "25 minutes"),
          twists("w7d46-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w7d49",
        title: "Day 49 – Back/Biceps",
        exercises: [
          cardio("w7d49-cardio-1", "25 minutes"),
          twists("w7d49-twists-1", "1 set of 150 reps"),
          ex(
            "w7d49-chins",
            "Chins",
            "1 warm-up set of 8–10 reps; 3 sets of 15 reps",
            4,
            { group: "Giant Set" },
          ),
          ex(
            "w7d49-cable-rows",
            "Cable Rows",
            "1 warm-up set of 8–10 reps; 3 sets of 15 reps",
            4,
            { group: "Giant Set" },
          ),
          ex(
            "w7d49-behind-neck-pulldowns",
            "Behind The Neck Pulldowns",
            "1 warm-up set of 8–10 reps; 3 sets of 15 reps",
            4,
            { group: "Giant Set" },
          ),
          ex(
            "w7d49-bent-over-smith-row",
            "Bent-Over Smith Machine Row",
            "1 warm-up set of 8–10 reps; 3 sets of 8–10 reps",
            4,
          ),
          ex(
            "w7d49-hammer-curls",
            "Hammer Curls",
            "2 warm-up sets of 8–10 reps; 3 sets of 20 reps",
            5,
          ),
          ex(
            "w7d49-barbell-curls",
            "Barbell Curls",
            "2 warm-up sets of 8–10 reps; 3 sets of 10–12 reps",
            5,
          ),
          ex("w7d49-hammer-cable-curls", "Hammer Cable Curls", "3 sets of 20 reps", 3),
          cardio("w7d49-cardio-2", "25 minutes"),
          twists("w7d49-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-8",
    label: "Week 8",
    days: [
      {
        id: "w8d51",
        title: "Day 51 – Shoulders/Calves/Abs",
        exercises: [
          cardio("w8d51-cardio-1", "25 minutes"),
          twists("w8d51-twists-1", "1 set of 150 reps"),
          ex(
            "w8d51-side-raises",
            "Side Raises",
            "Pyramid: 1 set each of 50, 40, 30, 20, 10 reps; drop set: 5 sets of 10 reps",
            10,
            {
              slotLabels: ["50", "40", "30", "20", "10", "Drop 1", "Drop 2", "Drop 3", "Drop 4", "Drop 5"],
            },
          ),
          ex(
            "w8d51-machine-hammer-press",
            "Machine Hammer Press",
            "2 warm-up sets of 8–10 reps; 1 triple drop set of 6–10 reps",
            3,
          ),
          ex(
            "w8d51-barbell-shrug",
            "Barbell Shrug",
            "1 warm-up set of 8–10 reps; 2 sets of 10–12 reps",
            3,
          ),
          ex("w8d51-seated-calf", "Seated Calf Raise", "3 sets of 10–12 reps", 3, { group: "Superset" }),
          ex("w8d51-machine-calf-press", "Machine Calf Press", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex(
            "w8d51-situps-legs-bench",
            "Sit Ups With Legs On a Bench",
            "3 sets of 30 reps (10 full reps, 10 bottom half-reps, 10 top half-reps)",
            3,
          ),
          cardio("w8d51-cardio-2", "25 minutes"),
          twists("w8d51-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w8d52",
        title: "Day 52 – Legs",
        exercises: [
          cardio("w8d52-cardio-1", "25 minutes"),
          twists("w8d52-twists-1", "1 set of 150 reps"),
          ex("w8d52-seated-ham-a", "Seated Hamstring Curl", "1 set of 20 reps", 1, {
            group: "Superset",
          }),
          ex("w8d52-leg-ext-a", "Leg Extensions", "1 set of 40 reps", 1, { group: "Superset" }),
          ex(
            "w8d52-squats",
            "Squats",
            "1 warm-up set of 8–10 reps; pyramid: 1 set of 40 reps, 1 set of 30 reps, 1 set of 10 reps",
            4,
            { slotLabels: ["WU", "40", "30", "10"] },
          ),
          ex("w8d52-leg-ext-b", "Leg Extensions", "2 sets of 20 reps", 2, { group: "Superset" }),
          ex("w8d52-seated-ham-b", "Seated Hamstring Curl", "2 sets of 20 reps", 2, {
            group: "Superset",
          }),
          cardio("w8d52-cardio-2", "25 minutes"),
          twists("w8d52-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w8d53",
        title: "Day 53 – Back/Chest",
        exercises: [
          cardio("w8d53-cardio-1", "25 minutes"),
          twists("w8d53-twists-1", "1 set of 150 reps"),
          ex("w8d53-pullups", "Pull-Ups", "3 sets of 16–20 reps", 3, { group: "Superset" }),
          ex("w8d53-db-press", "Dumbbell Press", "2 sets of 8–10 reps", 2, { group: "Superset" }),
          ex("w8d53-cable-rows", "Cable Rows", "3 sets of 12–16 reps", 3, { group: "Superset" }),
          ex("w8d53-incline-db-press", "Incline Dumbbell Press", "2 sets of 8–12 reps", 2, {
            group: "Superset",
          }),
          ex("w8d53-reverse-grip-pulldowns", "Reverse Grip Cable Pulldowns", "2 sets of 8–10 reps", 2, {
            group: "Superset",
          }),
          ex("w8d53-incline-flyes", "Incline Flyes", "2 sets of 8–10 reps", 2, { group: "Superset" }),
          ex(
            "w8d53-partial-deadlift",
            "Partial Deadlift",
            "1 warm-up set of 8–10 reps; 1 set of 30 reps; 1 drop set of 30 reps",
            3,
          ),
          cardio("w8d53-cardio-2", "25 minutes"),
          twists("w8d53-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w8d54",
        title: "Day 54 – Biceps/Triceps",
        exercises: [
          cardio("w8d54-cardio-1", "25 minutes"),
          twists("w8d54-twists-1", "1 set of 150 reps"),
          dtp("w8d54-alt-db-curls", "Alternating Dumbbell Curls", DTP10, { group: "DTP Superset" }),
          dtp(
            "w8d54-3-ex-tricep",
            "3-Exercise Tricep Extensions",
            DTP10,
            {
              group: "DTP Superset",
              prescription:
                "Alternate between Skullcrushers, Rockers, and Head Smackers; 1 set each of 50, 40, 30, 20, 10, 10, 20, 30, 40, 50 reps",
            },
          ),
          cardio("w8d54-cardio-2", "25 minutes"),
          twists("w8d54-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-9",
    label: "Week 9",
    days: [
      {
        id: "w9d58",
        title: "Day 58 – Shoulders/Calves/Abs",
        exercises: [
          cardio("w9d58-cardio-1", "25 minutes"),
          twists("w9d58-twists-1", "1 set of 150 reps"),
          ex("w9d58-standing-calf", "Standing Calf Raises", "10 sets of 15 reps", 10),
          ex(
            "w9d58-incline-situps",
            "Incline Sit Ups",
            "2 warm-up sets of 8–10 reps; 3 sets of 15 reps",
            5,
          ),
          dtp("w9d58-smith-oh-press", "Smith Overhead Press", DTP5_DOWN, { group: "DTP Set" }),
          dtp("w9d58-smith-oh-behind", "Smith Overhead Press – Behind The Neck", DTP5_UP, {
            group: "DTP Set",
          }),
          ex(
            "w9d58-upright-wide",
            "Upright Row – Wide Grip",
            "1 set of 10 reps, 1 set of 7 reps, 1 set of 5 reps, 1 triple drop set of 6–8 reps",
            4,
            { group: "Giant Set", slotLabels: ["10", "7", "5", "Drop"] },
          ),
          ex(
            "w9d58-upright-medium",
            "Upright Row – Medium Grip",
            "1 set of 10 reps, 1 set of 7 reps, 1 set of 5 reps, 1 triple drop set of 6–8 reps",
            4,
            { group: "Giant Set", slotLabels: ["10", "7", "5", "Drop"] },
          ),
          ex(
            "w9d58-upright-narrow",
            "Upright Row – Narrow Grip",
            "1 set of 10 reps, 1 set of 7 reps, 1 set of 5 reps, 1 triple drop set of 6–8 reps",
            4,
            { group: "Giant Set", slotLabels: ["10", "7", "5", "Drop"] },
          ),
          cardio("w9d58-cardio-2", "25 minutes"),
          twists("w9d58-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w9d59",
        title: "Day 59 – Legs",
        exercises: [
          cardio("w9d59-cardio-1", "25 minutes"),
          twists("w9d59-twists-1", "1 set of 150 reps"),
          ex(
            "w9d59-leg-press",
            "Leg Press",
            "2 warm-up sets of 8–10 reps; 1 triple drop set of 20, 10, 10 reps",
            3,
          ),
          ex("w9d59-hack-squats", "Hack Squats", "2 sets of 30 reps", 2, { group: "Superset" }),
          ex("w9d59-squats", "Squats", "2 sets of 10 reps", 2, { group: "Superset" }),
          ex(
            "w9d59-standing-ham",
            "Standing Hamstring Curls",
            "2 sets of 16–20 reps; 1 triple drop set of 16–20 reps",
            3,
            { group: "Superset" },
          ),
          ex("w9d59-stiff-leg-db-dl", "Stiff Legged Dumbbell Deadlift", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          cardio("w9d59-cardio-2", "25 minutes"),
          twists("w9d59-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w9d60",
        title: "Day 60 – Chest/Back",
        exercises: [
          cardio("w9d60-cardio-1", "25 minutes"),
          twists("w9d60-twists-1", "1 set of 150 reps"),
          ex("w9d60-machine-pullovers", "Machine Pullovers", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex("w9d60-flat-db-press-a", "Flat Dumbbell Press", "3 sets of 6–8 reps", 3, {
            group: "Superset",
          }),
          ex("w9d60-incline-flyes", "Incline Flyes", "3 sets of 10–12 reps", 3, { group: "Superset" }),
          ex("w9d60-bent-over-row", "Bent Over Row", "3 sets of 10–12 reps", 3, { group: "Superset" }),
          ex("w9d60-cable-crossovers", "Cable Crossovers", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex("w9d60-single-arm-db-row", "Single Arm Dumbbell Row", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex("w9d60-underhand-pulldown", "Underhand Cable Pulldown", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex("w9d60-flat-db-press-b", "Flat Dumbbell Press", "3 sets of 6–8 reps", 3, {
            group: "Superset",
          }),
          cardio("w9d60-cardio-2", "25 minutes"),
          twists("w9d60-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w9d62",
        title: "Day 62 – Biceps/Triceps",
        exercises: [
          cardio("w9d62-cardio-1", "25 minutes"),
          twists("w9d62-twists-1", "1 set of 150 reps"),
          ex(
            "w9d62-machine-preacher",
            "Machine Preacher Curls",
            "2 sets of 10–12 reps; 1 triple drop set of 10–12 reps",
            3,
            { group: "Superset" },
          ),
          ex(
            "w9d62-dips",
            "Dips",
            "2 sets of 10–12 reps; 1 triple drop set of 10–12 reps",
            3,
            { group: "Superset" },
          ),
          ex(
            "w9d62-tricep-rope",
            "Tricep Rope Extensions",
            "1 set of 12 reps; 1 drop set of 12 reps; 1 set of 12 reps",
            3,
            { group: "Superset" },
          ),
          ex(
            "w9d62-barbell-curls",
            "Barbell Curls",
            "1 set of 12 reps; 1 drop set of 12 reps; 1 set of 12 reps",
            3,
            { group: "Superset" },
          ),
          ex("w9d62-close-grip-bench", "Close Grip Bench Press", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex("w9d62-hammer-curls", "Hammer Curls", "3 sets of 10–12 reps", 3, { group: "Superset" }),
          ex("w9d62-standing-cable-curls", "Standing Cable Curls", "3 sets of 12 reps", 3, {
            group: "Superset",
          }),
          ex("w9d62-tricep-cable-ext", "Tricep Cable Extensions", "3 sets of 12 reps", 3, {
            group: "Superset",
          }),
          cardio("w9d62-cardio-2", "25 minutes"),
          twists("w9d62-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w9d63",
        title: "Day 63 – Shoulders/Calves/Abs",
        exercises: [
          cardio("w9d63-cardio-1", "25 minutes"),
          twists("w9d63-twists-1", "1 set of 150 reps"),
          ex(
            "w9d63-db-shoulder-press",
            "Dumbbell Shoulder Press",
            "2 warm-up sets of 8–10 reps; 3 sets of 10–12 reps",
            5,
          ),
          ex(
            "w9d63-side-lateral",
            "Side Lateral Raise",
            "2 warm-up sets of 8–10 reps; 4 sets of 10–12 reps",
            6,
            { group: "Superset" },
          ),
          ex(
            "w9d63-rear-raises",
            "Rear Raises",
            "2 warm-up sets of 8–10 reps; 4 sets of 10–12 reps",
            6,
            { group: "Superset" },
          ),
          ex(
            "w9d63-db-shrugs",
            "Dumbbell Shrugs",
            "1 warm-up set of 8–10 reps; 4 sets of 20 reps",
            5,
          ),
          ex(
            "w9d63-seated-calf-press",
            "Seated Calf Press",
            "1 warm-up set of 8–10 reps; 3 sets of 20 reps",
            4,
            { group: "Superset" },
          ),
          ex("w9d63-weighted-situps", "Weighted Sit Ups", "3 sets of 15–17 reps", 3, {
            group: "Superset",
          }),
          ex("w9d63-calf-machine-press", "Calf Machine Press", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex(
            "w9d63-incline-leg-raise",
            "Incline Leg Raise",
            "1 warm-up set of 8–10 reps; 3 sets of 12–15 reps",
            4,
            { group: "Superset" },
          ),
          cardio("w9d63-cardio-2", "25 minutes"),
          twists("w9d63-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-10",
    label: "Week 10",
    days: [
      {
        id: "w10d64",
        title: "Day 64 – Legs",
        exercises: [
          cardio("w10d64-cardio-1", "25 minutes"),
          twists("w10d64-twists-1", "1 set of 150 reps"),
          dtp("w10d64-leg-ext", "Leg Extensions", DTP10, { group: "DTP Superset" }),
          dtp("w10d64-seated-leg-curls", "Seated Leg Curls", DTP10, {
            group: "DTP Superset",
            prescription: "Same 10 sets",
          }),
          ex(
            "w10d64-standing-lunges",
            "Standing Lunges",
            "1 warm-up set of 8–10 reps; 3 sets of 10 reps",
            4,
          ),
          cardio("w10d64-cardio-2", "25 minutes"),
          twists("w10d64-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w10d66",
        title: "Day 66 – Chest And Back",
        exercises: [
          cardio("w10d66-cardio-1", "25 minutes"),
          twists("w10d66-twists-1", "1 set of 150 reps"),
          dtp("w10d66-db-chest-press", "Dumbbell Chest Press", DTP10, { group: "DTP Superset" }),
          dtp("w10d66-bent-over-rows", "Bent-Over Rows", DTP10, {
            group: "DTP Superset",
            prescription: "Same 10 sets",
          }),
          cardio("w10d66-cardio-2", "25 minutes"),
          twists("w10d66-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w10d68",
        title: "Day 68 – Legs/Shoulders",
        exercises: [
          cardio("w10d68-cardio-1", "25 minutes"),
          twists("w10d68-twists-1", "1 set of 150 reps"),
          ex(
            "w10d68-box-squats",
            "Box Squats",
            "1 warm-up set of 8–10 reps; 3 sets of 6–8 reps",
            4,
          ),
          ex("w10d68-rack-squats", "Rack Squats", "3 sets of 6 reps", 3),
          ex(
            "w10d68-single-arm-shoulder",
            "Single Arm Shoulder Press",
            "1 warm-up set of 8–10 reps; 3 sets of 10 reps",
            4,
          ),
          ex("w10d68-side-db-raises", "Side Dumbbell Raises", "2 sets of 15–20 reps", 2, {
            group: "Giant Set",
          }),
          ex("w10d68-leaning-db-raises", "Leaning Dumbbell Raises", "2 sets of 15–20 reps", 2, {
            group: "Giant Set",
          }),
          ex("w10d68-side-cable-raises", "Side Cable Raises", "2 sets of 15–20 reps", 2, {
            group: "Giant Set",
          }),
          cardio("w10d68-cardio-2", "25 minutes"),
          twists("w10d68-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w10abs",
        title: "Abs/Calves",
        exercises: [
          cardio("w10abs-cardio-1", "25 minutes"),
          twists("w10abs-twists-1", "1 set of 150 reps"),
          ex("w10abs-standing-calf-press", "Standing Calf Press", "4 sets of 20 reps", 4, {
            group: "Circuit",
          }),
          ex("w10abs-45-calf-press", "45 Degree Calf Press Machine", "4 sets of 20 reps", 4, {
            group: "Circuit",
          }),
          ex("w10abs-hanging-leg-raises", "Hanging Leg Raises", "4 sets of 20 reps", 4, {
            group: "Circuit",
          }),
          ex("w10abs-incline-crunches", "Incline Crunches", "4 sets of 20 reps", 4, { group: "Circuit" }),
          ex("w10abs-standing-twists", "Standing Twists", "1 set of 1 minute", 1, { group: "Circuit" }),
          cardio("w10abs-cardio-2", "25 minutes"),
          twists("w10abs-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w10d70",
        title: "Day 70 – Back/Biceps/Triceps",
        exercises: [
          cardio("w10d70-cardio-1", "25 minutes"),
          twists("w10d70-twists-1", "1 set of 150 reps"),
          ex("w10d70-reverse-grip-bor", "Reverse Grip Bent Over Rows", "3 sets of 6–10 reps", 3),
          ex("w10d70-rack-deadlifts", "Rack Deadlifts", "3 sets of 4–6 reps", 3, { group: "Superset" }),
          ex("w10d70-straight-arm-pullovers", "Straight Arm Pullovers", "3 sets of 10–12 reps", 3, {
            group: "Superset",
          }),
          ex("w10d70-single-arm-rows", "Single Arm Rows", "3 sets of 10–12 reps", 3),
          ex("w10d70-incline-biceps", "Incline Biceps Curls", "3 sets of 8–12 reps", 3, {
            group: "Giant Set",
          }),
          ex("w10d70-rope-curls", "Rope Curls", "3 sets of 10–12 reps", 3, { group: "Giant Set" }),
          ex("w10d70-reverse-grip-pullups", "Reverse Grip Pullups", "3 sets of 8–12 reps", 3, {
            group: "Giant Set",
          }),
          ex("w10d70-tricep-cable-ext", "Tricep Cable Extensions", "3 sets of 20 reps", 3, {
            group: "Giant Set",
          }),
          ex("w10d70-oh-tricep-ext", "Overhead Tricep Extensions", "3 sets of 12 reps", 3, {
            group: "Giant Set",
          }),
          ex("w10d70-dips", "Dips", "3 sets of 10 reps", 3, { group: "Giant Set" }),
          cardio("w10d70-cardio-2", "25 minutes"),
          twists("w10d70-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-11",
    label: "Week 11",
    days: [
      {
        id: "w11d73",
        title: "Day 73 – Legs",
        exercises: [
          cardio("w11d73-cardio-1", "25 minutes"),
          twists("w11d73-twists-1", "1 set of 150 reps"),
          dtp("w11d73-leg-press", "Leg Press", DTP10),
          cardio("w11d73-cardio-2", "25 minutes"),
          twists("w11d73-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w11d74",
        title: "Day 74 – Chest/Back",
        exercises: [
          cardio("w11d74-cardio-1", "25 minutes"),
          twists("w11d74-twists-1", "1 set of 150 reps"),
          dtp("w11d74-reverse-grip-pulldowns", "Reverse Grip Cable Pulldowns", DTP10, {
            group: "DTP Superset",
          }),
          dtp("w11d74-incline-db-press", "Incline Dumbbell Press", DTP10, {
            group: "DTP Superset",
            prescription: "Same 10 sets",
          }),
          cardio("w11d74-cardio-2", "25 minutes"),
          twists("w11d74-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w11d75",
        title: "Day 75 – Shoulders/Calves/Abs",
        exercises: [
          cardio("w11d75-cardio-1", "25 minutes"),
          twists("w11d75-twists-1", "1 set of 150 reps"),
          dtp("w11d75-military-behind", "Seated Military Press Behind the Head", DTP5_DOWN, {
            group: "DTP Set",
          }),
          dtp("w11d75-military-press", "Seated Military Press", DTP5_UP, { group: "DTP Set" }),
          ex("w11d75-upright-bb-row", "Upright Barbell Row", "3 sets of 15–20 reps", 3, {
            group: "Giant Set",
          }),
          ex("w11d75-seated-calf-press", "Seated Calf Press", "3 sets of 15–20 reps", 3, {
            group: "Giant Set",
          }),
          ex("w11d75-weighted-situps", "Weighted Sit-Ups", "3 sets of 15–20 reps", 3, {
            group: "Giant Set",
          }),
          cardio("w11d75-cardio-2", "25 minutes"),
          twists("w11d75-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
  {
    id: "week-12",
    label: "Week 12",
    days: [
      {
        id: "w12d78",
        title: "Day 78 – Legs",
        exercises: [
          cardio("w12d78-cardio-1", "25 minutes"),
          twists("w12d78-twists-1", "1 set of 150 reps"),
          ex(
            "w12d78-leg-press",
            "Leg Press",
            "2 warm-up sets of 8–10 reps; 1 set each of 50, 40, 30, 20, 10 reps",
            7,
            {
              group: "1/2 DTP Set",
              slotLabels: ["WU 1", "WU 2", "50", "40", "30", "20", "10"],
            },
          ),
          ex("w12d78-seated-ham", "Seated Hamstring Curls", "5 sets of 15–20 reps", 5, {
            group: "Superset",
          }),
          ex("w12d78-seated-leg-ext", "Seated Leg Extensions", "5 sets of 15–20 reps", 5, {
            group: "Superset",
          }),
          cardio("w12d78-cardio-2", "25 minutes"),
          twists("w12d78-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w12d79",
        title: "Day 79 – Chest/Back",
        exercises: [
          cardio("w12d79-cardio-1", "25 minutes"),
          twists("w12d79-twists-1", "1 set of 150 reps"),
          dtp("w12d79-db-press", "Dumbbell Press", DTP10, { group: "DTP Superset" }),
          dtp("w12d79-bent-over-db-row", "Bent-Over Dumbbell Row", DTP10, {
            group: "DTP Superset",
            prescription: "Same 10 sets",
          }),
          cardio("w12d79-cardio-2", "25 minutes"),
          twists("w12d79-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w12d80",
        title: "Day 80 – Shoulders/Calves/Abs",
        exercises: [
          cardio("w12d80-cardio-1", "25 minutes"),
          twists("w12d80-twists-1", "1 set of 150 reps"),
          dtp("w12d80-db-shoulder-down", "Dumbbell Shoulder Press", DTP5_DOWN, {
            group: "1/2 DTP Set",
          }),
          dtp("w12d80-db-shoulder-up", "Dumbbell Shoulder Press", DTP5_UP, {
            group: "1/2 DTP Superset",
          }),
          ex("w12d80-db-shrugs", "Dumbbell Shrugs", "5 sets of 20–25 reps", 5),
          ex("w12d80-incline-leg-raises", "Incline Lying Leg Raises", "3 sets of 15–20 reps", 3, {
            group: "Superset",
          }),
          ex("w12d80-seated-calf", "Seated Calf Raises", "3 sets of 15–20 reps", 3, {
            group: "Superset",
          }),
          cardio("w12d80-cardio-2", "25 minutes"),
          twists("w12d80-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w12d83",
        title: "Day 83 – Biceps/Triceps",
        exercises: [
          cardio("w12d83-cardio-1", "25 minutes"),
          twists("w12d83-twists-1", "1 set of 150 reps"),
          dtp("w12d83-tricep-pushdown", "Triceps Pushdown With V-Bar", DTP10, {
            group: "DTP Superset",
          }),
          dtp("w12d83-standing-cable-curls", "Standing Cable Curls", DTP10, {
            group: "DTP Superset",
            prescription: "Same 10 sets",
          }),
          cardio("w12d83-cardio-2", "25 minutes"),
          twists("w12d83-twists-2", "1 set of 150 reps"),
        ],
      },
      {
        id: "w12d84",
        title: "Day 84 – Legs",
        exercises: [
          cardio("w12d84-cardio-1", "25 minutes"),
          twists("w12d84-twists-1", "1 set of 150 reps"),
          dtp("w12d84-seated-ham", "Seated Hamstring Curls", DTP10, { group: "DTP Superset" }),
          dtp("w12d84-leg-ext", "Leg Extensions", DTP10, {
            group: "DTP Superset",
            prescription: "Same 10 sets",
          }),
          cardio("w12d84-cardio-2", "25 minutes"),
          twists("w12d84-twists-2", "1 set of 150 reps"),
        ],
      },
    ],
  },
];
