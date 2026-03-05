export const mcqData = {
  question:
    "Statements:\n1. All men are fish\n2. Some birds are fish\nConclusions:\nI. Some fishes are birds\nII. Some birds are not men",
  correctAnswer: "B",
  optionA: "Only conclusion II follows",
  optionB: "Only conclusion I follows",
  optionC: "Neither conclusion I nor II follows",
  optionD: "Both conclusions I and II follow",
  explanation:
    "Some birds are fish implies some fishes are birds. Nothing definite can be concluded about birds being men or not. Hence, only conclusion I follows.",
  questionLevel: "Medium",
};

export const codingProblemData = {
  title: "Compute a/b",
  difficulty: "Easy",
  description: `You are given two integers a and b. Your task is to compute the result of dividing a by b.

Note: b will never be zero. The output must be displayed in decimal (floating-point) format with precision.

### Input Format
Single line containing integer a and b.

### Examples
#### Example 1
**Input:**
\`\`\`
5 2
\`\`\`
**Output:**
\`\`\`
2.5
\`\`\`
**Explanation:**
\`\`\`
5 divided by 2 gives 2.5, so the result is 2.5.
\`\`\`

#### Example 2
**Input:**
\`\`\`
4 4
\`\`\`
**Output:**
\`\`\`
1.0
\`\`\`
**Explanation:**
\`\`\`
4 divided by 4 gives 1.0, so the result is 1.0.
\`\`\`

### Task
You do not need to read input or print anything. Complete the function compute(a, b) and return the result of a / b.

### Constraints
-10^3 <= a, b <= 10^3, b != 0`,
  inputRules: "Single line containing integer a and b.",
};

export const sqlProblemData = {
  title: "Second Highest Salary",
  difficulty: "Medium",
  description: `Write a SQL query to find the second highest salary from the Employee table.

### Input Format
The \`Employee\` table contains employee records.

### Output Format
Return one column named \`second_highest_salary\`.

### Example 1
\`\`\`sql
SELECT MAX(salary) AS second_highest_salary
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);
\`\`\`

**Output:**
\`\`\`
85000
\`\`\`

**Explanation:**
\`\`\`
Salaries are 70000, 55000, 90000, 85000.
Highest is 90000. The next highest is 85000.
\`\`\`
`,
  inputRules: "Write only the SQL query.",
  tableColumns: ["id", "name", "salary"],
  tableRows: [
    ["1", "Alice", "70000"],
    ["2", "Bob", "55000"],
    ["3", "Charlie", "90000"],
    ["4", "Diana", "85000"],
  ],
};
