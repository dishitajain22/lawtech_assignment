const express = require("express");
const path = require("path");
const problemsAPI = require("./data/problems-api");
const TemplateRenderer = require("./services/template-renderer");

const app = express();
const PORT = process.env.PORT || 3000;

// Set view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Middleware to parse JSON (for API endpoints)
app.use(express.json());

// API Routes for dynamic problem data
app.get("/api/problems", (req, res) => {
  try {
    const problems = problemsAPI.getAllProblems();
    res.json({
      success: true,
      data: problems,
      count: problems.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch problems",
    });
  }
});

app.get("/api/problems/:type", (req, res) => {
  try {
    const { type } = req.params;
    const problems = problemsAPI.getProblemsByType(type);
    res.json({
      success: true,
      data: problems,
      count: problems.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch problems by type",
    });
  }
});

app.get("/api/problem/:id", (req, res) => {
  try {
    const { id } = req.params;
    const problem = problemsAPI.getProblemWithCalculations(id);
    if (!problem) {
      return res.status(404).json({
        success: false,
        error: "Problem not found",
      });
    }
    res.json({
      success: true,
      data: problem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch problem",
    });
  }
});

// Main Routes
app.get("/", (req, res) => {
  try {
    const problems = problemsAPI.getAllProblems();
    res.render("index", {
      title: "Mathematical Template Solutions - Dynamic API",
      problems: problems.map((p) => ({
        id: p.id,
        title: p.title,
        type: p.type,
        template: p.template,
        description: `Template ${p.template} - ${p.formula.main}`,
      })),
    });
  } catch (error) {
    res.status(500).send("Error loading problems");
  }
});

// API Documentation route
app.get("/api-docs", (req, res) => {
  res.render("api-docs", {
    title: "API Documentation - Mathematical Templates",
  });
});

// Dynamic problem routes
app.get("/problem/:id", (req, res) => {
  try {
    const { id } = req.params;
    const problemData = problemsAPI.getProblemWithCalculations(id);

    if (!problemData) {
      return res.status(404).send("Problem not found");
    }

    const renderedData = TemplateRenderer.renderProblem(problemData);
    const breadcrumbs = TemplateRenderer.generateBreadcrumbs(
      problemData.type,
      id
    );

    const templateName =
      problemData.template === 1
        ? "dynamic-trigonometry"
        : "dynamic-compound-interest";

    res.render(templateName, {
      ...renderedData,
      breadcrumbs: breadcrumbs,
    });
  } catch (error) {
    console.error("Error rendering problem:", error);
    res.status(500).send("Error loading problem");
  }
});
app.get("/trigonometry/problem1", (req, res) => {
  res.render("trigonometry/problem1", {
    title: "Trigonometry Problem 1 - Right Triangle with sides 5, 12, 13",
  });
});

app.get("/trigonometry/problem2", (req, res) => {
  res.render("trigonometry/problem2", {
    title: "Trigonometry Problem 2 - Right Triangle with sides 8, 15, 17",
  });
});

// Alternative routes for direct ID access
app.get("/trigonometry/trig1", (req, res) => {
  res.redirect("/trigonometry/problem1");
});

app.get("/trigonometry/trig2", (req, res) => {
  res.redirect("/trigonometry/problem2");
});

// Template 2 Routes (Compound Interest)
app.get("/compound-interest/problem1", (req, res) => {
  res.render("compound-interest/problem1", {
    title: "Compound Interest Problem 1 - Find Rate",
  });
});

app.get("/compound-interest/problem2", (req, res) => {
  res.render("compound-interest/problem2", {
    title: "Compound Interest Problem 2 - Find Amount",
  });
});

// Alternative routes for direct ID access
app.get("/compound-interest/interest1", (req, res) => {
  res.redirect("/compound-interest/problem1");
});

app.get("/compound-interest/interest2", (req, res) => {
  res.redirect("/compound-interest/problem2");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
