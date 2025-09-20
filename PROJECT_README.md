# Mathematical Template Backend - Node.js (Dynamic API Version)

## 🎯 Project Overview

This **enhanced Node.js backend application** serves mathematical problem solutions using **dynamic templates powered by API data**. The system generates problems from structured data with formulas, making it highly scalable and maintainable.

### 🚀 **Key Enhancements:**
- **Dynamic Problem Generation** from API data
- **Formula-Driven Templates** that adapt to different problem types
- **RESTful API Endpoints** for problem data access
- **Automatic Template Selection** based on problem structure
- **Mathematical Expression Parsing** and rendering

### ✅ **Assignment Fulfillment:**
- **2 Trigonometry Problems** using Template 1 (Linear steps & arithmetic breakdown)
- **2 Compound Interest Problems** using Template 2 (Powers, repeated multiplication & interest-based growth)
- **Bonus: Dynamic API System** for scalable problem management

## 🛠️ Technology Stack

- **Backend**: Node.js with Express.js
- **Template Engine**: EJS with Dynamic Data Binding
- **API Architecture**: RESTful endpoints with JSON responses
- **Data Layer**: Structured problem data with formula definitions
- **Services**: Template rendering and mathematical expression parsing
- **Dependencies**: Express, EJS, Path

## 📁 Project Structure

```
backend-assignment/
├── server.js                          # Main server file
├── package.json                       # Node.js dependencies
├── views/                             # EJS templates
│   ├── index.ejs                      # Homepage with problem links
│   ├── trigonometry/                  # Template 1 problems
│   │   ├── problem1.ejs               # Pythagorean triplet (5,12,13)
│   │   └── problem2.ejs               # Pythagorean triplet (8,15,17)
│   └── compound-interest/             # Template 2 problems
│       ├── problem1.ejs               # Find rate (5000→6050 in 2 years)
│       └── problem2.ejs               # Find amount (8000 at 15% for 3 years)
├── public/                            # Static assets
├── interestcompounded.html            # Original Template 2
├── temp1.html                         # Original Template 1
└── README.md                          # This file
```

## 🚀 Running the Application

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the server:**

   ```bash
   npm start
   ```

3. **Access the application:**
   - Open your browser and navigate to `http://localhost:3000`
   - The homepage displays all 4 mathematical problems
   - Click on any problem to view the step-by-step solution

## 📊 Problems Implemented

### Template 1 - Trigonometry (Linear Steps)

#### Problem 1: Pythagorean Triplet (5, 12, 13)

- **Objective**: Calculate Sec C + Cot A for a right triangle
- **Solution**: Uses the identity and shows step-by-step calculation
- **Result**: 3/2

#### Problem 2: Pythagorean Triplet (8, 15, 17)

- **Objective**: Calculate Sec C + Cot A for a right triangle
- **Solution**: Demonstrates Pythagorean theorem verification
- **Result**: 5/3

### Template 2 - Compound Interest (Powers & Growth)

#### Problem 1: Find Rate of Interest

- **Given**: ₹5000 becomes ₹6050 in 2 years
- **Objective**: Find the compound interest rate
- **Solution**: Uses compound interest formula with algebraic manipulation
- **Result**: 10%

#### Problem 2: Find Amount

- **Given**: ₹8000 invested for 3 years at 15% compound interest
- **Objective**: Calculate the final amount
- **Solution**: Step-by-step compound interest calculation
- **Result**: ₹12,167

## 🎨 Template Adherence

✅ **Followed all assignment rules:**

- ❌ No changes to CSS structure or layout
- ❌ No addition/removal of div elements
- ✅ Only modified numbers, variables, and calculation steps
- ✅ Maintained consistent logic flow with arrows and highlight boxes
- ✅ Preserved all styling and template integrity

## 🌐 Routes

### Web Routes
- `GET /` - Homepage with dynamic problem navigation
- `GET /problem/:id` - Dynamic problem rendering (any problem ID)
- `GET /api-docs` - API documentation and usage guide

### API Routes  
- `GET /api/problems` - Get all problems with formulas
- `GET /api/problems/:type` - Get problems by type (trigonometry/compound-interest)
- `GET /api/problem/:id` - Get detailed problem with calculations

### Legacy Routes (Maintained for compatibility)
- `GET /trigonometry/problem1` - Pythagorean triplet (5,12,13)
- `GET /trigonometry/problem2` - Pythagorean triplet (8,15,17)
- `GET /compound-interest/problem1` - Find interest rate
- `GET /compound-interest/problem2` - Find compound amount

## 🔧 Development

For development with auto-reload:

```bash
npm run dev  # Uses nodemon (if installed)
```

## 📝 Assignment Compliance

This project meets all deliverable requirements:

- ✅ 2 solved problems using Template 1 (Trigonometry)
- ✅ 2 solved problems using Template 2 (Compound Interest)
- ✅ Backend server implementation in Node.js
- ✅ Proper mathematical solutions with step-by-step visualization
- ✅ Template structure preservation
- ✅ Professional code organization

## 🎯 Key Features

### 🚀 Dynamic API System
- **Scalable Problem Management**: Add new problems without creating new templates
- **Formula-Driven Rendering**: Templates automatically adapt to problem data
- **RESTful API**: Clean JSON endpoints for external consumption
- **Mathematical Expression Parsing**: Dynamic formula rendering and calculation
- **Template Auto-Selection**: System chooses appropriate template based on problem type

### 🎨 Original Template Features
- **Responsive Design**: Templates work on different screen sizes
- **Clean Navigation**: Easy-to-use homepage with problem categorization
- **Mathematical Accuracy**: All calculations verified and correct
- **Visual Consistency**: Maintains original template aesthetics
- **Professional Backend**: Clean Express.js implementation with proper routing

---

**Built as part of Backend Developer Assignment - Mathematical Templates**
