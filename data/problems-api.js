// Mock API data for mathematical problems
// In a real application, this would come from a database or external API

const problemsData = {
  trigonometry: [
    {
      id: "trig1",
      title: "Pythagorean Triplet Problem 1",
      type: "trigonometry",
      template: 1,
      formula: {
        main: "Sec C + Cot A",
        components: [
          {
            name: "Sec C",
            formula: "Hypotenuse/Base",
            explanation: "Secant is reciprocal of cosine"
          },
          {
            name: "Cot A", 
            formula: "Perpendicular/Base",
            explanation: "Cotangent is reciprocal of tangent"
          }
        ]
      },
      data: {
        triangle: {
          sides: { a: 5, b: 12, c: 13 },
          labels: { perpendicular: "AB", base: "BC", hypotenuse: "AC" },
          points: { A: "A", B: "B", C: "C" }
        },
        calculations: [
          {
            step: "Verify Pythagorean triplet",
            equation: "13² - 12² = 5²",
            values: "169 - 144 = 25",
            result: "5, 12, 13 is a Pythagorean triplet"
          },
          {
            step: "Calculate Sec C",
            equation: "Hypotenuse/Base",
            values: "13/12",
            result: "13/12"
          },
          {
            step: "Calculate Cot A",
            equation: "Perpendicular/Base", 
            values: "5/12",
            result: "5/12"
          },
          {
            step: "Final calculation",
            equation: "Sec C + Cot A",
            values: "13/12 + 5/12",
            result: "18/12 = 3/2"
          }
        ]
      }
    },
    {
      id: "trig2", 
      title: "Pythagorean Triplet Problem 2",
      type: "trigonometry",
      template: 1,
      formula: {
        main: "Sec C + Cot A",
        components: [
          {
            name: "Sec C",
            formula: "Hypotenuse/Base",
            explanation: "Secant is reciprocal of cosine"
          },
          {
            name: "Cot A",
            formula: "Perpendicular/Base", 
            explanation: "Cotangent is reciprocal of tangent"
          }
        ]
      },
      data: {
        triangle: {
          sides: { a: 8, b: 15, c: 17 },
          labels: { perpendicular: "AB", base: "BC", hypotenuse: "AC" },
          points: { A: "A", B: "B", C: "C" }
        },
        calculations: [
          {
            step: "Verify Pythagorean triplet",
            equation: "17² - 15² = 8²",
            values: "289 - 225 = 64",
            result: "8, 15, 17 is a Pythagorean triplet"
          },
          {
            step: "Calculate Sec C",
            equation: "Hypotenuse/Base",
            values: "17/15", 
            result: "17/15"
          },
          {
            step: "Calculate Cot A",
            equation: "Perpendicular/Base",
            values: "8/15",
            result: "8/15"
          },
          {
            step: "Final calculation", 
            equation: "Sec C + Cot A",
            values: "17/15 + 8/15",
            result: "25/15 = 5/3"
          }
        ]
      }
    }
  ],
  
  compoundInterest: [
    {
      id: "interest1",
      title: "Compound Interest - Find Rate",
      type: "compound-interest", 
      template: 2,
      formula: {
        main: "A = P(1 + r/100)^n",
        components: [
          {
            name: "A", 
            formula: "Final Amount",
            explanation: "Amount after compound interest"
          },
          {
            name: "P",
            formula: "Principal",
            explanation: "Initial investment amount"
          },
          {
            name: "r",
            formula: "Rate of Interest", 
            explanation: "Annual interest rate percentage"
          },
          {
            name: "n",
            formula: "Time Period",
            explanation: "Number of years"
          }
        ]
      },
      data: {
        given: {
          principal: 5000,
          amount: 6050, 
          time: 2,
          rate: "unknown"
        },
        calculations: [
          {
            step: "Apply compound interest formula",
            equation: "6050 = 5000(1 + r/100)²",
            values: "(1 + r/100)² = 6050/5000",
            result: "(1 + r/100)² = 121/100"
          },
          {
            step: "Take square root",
            equation: "1 + r/100 = √(121/100)",
            values: "1 + r/100 = 11/10",
            result: "1 + r/100 = 1.1"
          },
          {
            step: "Solve for rate",
            equation: "r/100 = 1.1 - 1",
            values: "r/100 = 0.1",
            result: "r = 10%"
          }
        ],
        breakdown: {
          numerator: 121,
          denominator: 100,
          squares: { num: 11, den: 10 }
        }
      }
    },
    {
      id: "interest2",
      title: "Compound Interest - Find Amount", 
      type: "compound-interest",
      template: 2,
      formula: {
        main: "A = P(1 + r/100)^n",
        components: [
          {
            name: "A",
            formula: "Final Amount",
            explanation: "Amount after compound interest"
          },
          {
            name: "P", 
            formula: "Principal",
            explanation: "Initial investment amount"
          },
          {
            name: "r",
            formula: "Rate of Interest",
            explanation: "Annual interest rate percentage" 
          },
          {
            name: "n",
            formula: "Time Period",
            explanation: "Number of years"
          }
        ]
      },
      data: {
        given: {
          principal: 8000,
          rate: 15,
          time: 3,
          amount: "unknown"
        },
        calculations: [
          {
            step: "Apply compound interest formula",
            equation: "A = 8000(1 + 15/100)³",
            values: "A = 8000(1.15)³",
            result: "A = 8000 × 1.520875"
          },
          {
            step: "Simplify fraction",
            equation: "1 + 15/100 = 115/100 = 23/20",
            values: "(23/20)³ = 12167/8000",
            result: "Simplified calculation"
          },
          {
            step: "Final calculation",
            equation: "A = 8000 × 12167/8000", 
            values: "A = 12167",
            result: "A = ₹12,167"
          }
        ],
        breakdown: {
          fraction: { num: 23, den: 20 },
          cube: { num: 12167, den: 8000 }
        }
      }
    }
  ]
};

// API endpoints simulation
const problemsAPI = {
  // Get all problems
  getAllProblems: () => {
    const allProblems = [];
    Object.values(problemsData).forEach(categoryProblems => {
      allProblems.push(...categoryProblems);
    });
    return allProblems;
  },

  // Get problems by type
  getProblemsByType: (type) => {
    const typeMap = {
      'trigonometry': 'trigonometry',
      'compound-interest': 'compoundInterest'
    };
    return problemsData[typeMap[type]] || [];
  },

  // Get specific problem by ID
  getProblemById: (id) => {
    const allProblems = problemsAPI.getAllProblems();
    return allProblems.find(problem => problem.id === id);
  },

  // Get problem with calculations
  getProblemWithCalculations: (id) => {
    const problem = problemsAPI.getProblemById(id);
    if (!problem) return null;
    
    return {
      ...problem,
      calculatedSteps: problem.data.calculations,
      formulaBreakdown: problem.formula
    };
  }
};

module.exports = problemsAPI;