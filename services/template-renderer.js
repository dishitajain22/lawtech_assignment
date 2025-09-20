// Dynamic template rendering service
// Handles formula parsing and template data generation

class TemplateRenderer {
  
  // Generate color classes for numbered elements
  static getColorClass(index) {
    const colors = [
      'linear-gradient(to bottom, #F8BACA, #A1C1E0)',
      'linear-gradient(to bottom, #EBE0C7, #97B5BB)', 
      'linear-gradient(to bottom, #F3DDFF, #F9FAD7)',
      'linear-gradient(to bottom, #FFBFBD, #C0EEFC)',
      'linear-gradient(to bottom, #F5DEE7, #EEB8CC)',
      'linear-gradient(to bottom, #FFB686, #F3DDFF)',
      'linear-gradient(to bottom, #CA8454, #FBF6F3)',
      'linear-gradient(to bottom, #3399FE, #F0F7FF)',
      'linear-gradient(to bottom, #B8DDFF, #ffffff)',
      'linear-gradient(to bottom, #F1FAFB, #8DD6D8)'
    ];
    return colors[index % colors.length];
  }

  // Parse mathematical expressions
  static parseExpression(expression, values = {}) {
    // Replace variables in expression with actual values
    let parsed = expression;
    Object.keys(values).forEach(key => {
      const regex = new RegExp(`\\b${key}\\b`, 'g');
      parsed = parsed.replace(regex, values[key]);
    });
    return parsed;
  }

  // Generate fraction components
  static generateFraction(numerator, denominator, highlighted = false) {
    return {
      numerator: numerator,
      denominator: denominator,
      isHighlighted: highlighted,
      display: `${numerator}/${denominator}`
    };
  }

  // Generate step data for trigonometry template
  static generateTrigonometrySteps(problemData) {
    const { triangle, calculations } = problemData.data;
    
    return {
      triangle: {
        sides: triangle.sides,
        labels: {
          perpendicular: `${triangle.sides.a} cm`,
          base: `${triangle.sides.b} cm`, 
          hypotenuse: `${triangle.sides.c} cm`
        },
        points: triangle.points
      },
      mainEquation: {
        left: `${triangle.points.A}${triangle.points.C}`,
        right: `${triangle.points.B}${triangle.points.C}`,
        result: 1
      },
      verification: {
        equation: calculations[0].equation,
        values: calculations[0].values,
        conclusion: calculations[0].result
      },
      secantCalculation: {
        fraction: this.generateFraction(triangle.sides.c, triangle.sides.b),
        label: 'Sec C'
      },
      cotangentCalculation: {
        fraction: this.generateFraction(triangle.sides.a, triangle.sides.b),
        label: 'Cot A'
      },
      finalResult: {
        sum: this.generateFraction(
          triangle.sides.c + triangle.sides.a, 
          triangle.sides.b
        ),
        simplified: calculations[3].result
      }
    };
  }

  // Generate step data for compound interest template  
  static generateCompoundInterestSteps(problemData) {
    const { given, calculations, breakdown } = problemData.data;
    
    return {
      problemType: given.rate === "unknown" ? "findRate" : "findAmount",
      given: given,
      mainFormula: problemData.formula.main,
      steps: calculations.map((calc, index) => ({
        id: index + 1,
        description: calc.step,
        equation: calc.equation,
        values: calc.values,
        result: calc.result,
        colorClass: this.getColorClass(index)
      })),
      breakdown: breakdown,
      finalAnswer: {
        value: given.rate === "unknown" ? 
          calculations[calculations.length - 1].result :
          calculations[calculations.length - 1].result,
        isHighlighted: true
      }
    };
  }

  // Main rendering method
  static renderProblem(problemData) {
    if (!problemData) return null;

    const baseData = {
      id: problemData.id,
      title: problemData.title,
      type: problemData.type,
      template: problemData.template,
      formula: problemData.formula
    };

    if (problemData.template === 1) {
      return {
        ...baseData,
        templateData: this.generateTrigonometrySteps(problemData)
      };
    } else if (problemData.template === 2) {
      return {
        ...baseData,
        templateData: this.generateCompoundInterestSteps(problemData)
      };
    }

    return baseData;
  }

  // Generate navigation breadcrumbs
  static generateBreadcrumbs(type, problemId) {
    const typeLabels = {
      'trigonometry': 'Trigonometry',
      'compound-interest': 'Compound Interest'
    };

    return [
      { label: 'Home', url: '/' },
      { label: typeLabels[type] || type, url: `/${type}` },
      { label: problemId, url: `/${type}/${problemId}`, active: true }
    ];
  }
}

module.exports = TemplateRenderer;