export const MISCONCEPTIONS = {
  physics: [
    { concept: "voltage", wrong: "Voltage is the flow of electricity", correct: "Voltage is electrical pressure (potential difference), not flow — current is the flow" },
    { concept: "current", wrong: "Current gets used up in a circuit", correct: "Current is conserved — same in series circuits" },
    { concept: "force", wrong: "A moving object needs a continuous force to keep moving", correct: "Objects in motion stay in motion unless acted on — Newton's First Law" },
    { concept: "gravity", wrong: "Heavier objects fall faster", correct: "All objects fall at the same rate in a vacuum — mass doesn't affect free-fall acceleration" },
    { concept: "heat_vs_temperature", wrong: "Heat and temperature are the same thing", correct: "Temperature is average kinetic energy; heat is total thermal energy transferred" }
  ],
  mathematics: [
    { concept: "fractions_division", wrong: "Dividing always makes numbers smaller", correct: "Dividing by a fraction less than 1 makes the number larger" },
    { concept: "negative_multiplication", wrong: "Multiplying always makes numbers bigger", correct: "Multiplying two negatives gives a positive; multiplying by a fraction < 1 reduces" },
    { concept: "probability", wrong: "After many tails, heads is 'due'", correct: "Each coin flip is independent — the gambler's fallacy" },
    { concept: "algebra_distribution", wrong: "(a+b)² = a² + b²", correct: "(a+b)² = a² + 2ab + b² — the middle term is always forgotten" }
  ]
};
