// usually we put these commands at the top of file
const { validateCourse } = require("./validations");

// basic crud api
const express = require("express");

const app = express(); // app is your server

app.use(express.json());
// express.json() is a middleware, it helps parse json data

const port = process.env.PORT || 3000;
// use local port 3000 or any other port set by your environment

// inside index.js
// before app.get(...)
const courses = [
  {
    id: 1,
    name: "SWE",
    enrollment: 20,
  },
  {
    id: 2,
    name: "FP",
    enrollment: 10,
  },
  {
    id: 3,
    name: "Python",
    enrollment: 30,
  },
];

app.get("/", async (req, res) => {
  res.send("Backend Basics...");
});

// in the same index.js file
app.get("/api/courses", async (req, res) => {
  res.send(courses);
});

app.get("/api/courses/:id", async (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id));
  if (!course) res.status(404).send("Course does not exist...");
  else res.send(course);
});

app.post("/api/courses", async (req, res) => {
  const userInput = {
    name: req.body.name,
    enrollment: req.body.enrollment,
  };
  const { error, value } = validateCourse(userInput);

  if (error) {
    return res.status(400).send(error.message);
  } else {
    const newCourse = {
      id: courses.length + 1,
      name: req.body.name,
      enrollment: req.body.enrollment,
    };
    courses.push(newCourse); // add to the course list
    return res.send(newCourse); //convention, return the new object
  }
});

app.put("/api/courses/:id", async (req, res) => {
  // Step 1: Look up the course, if not found return 404
  const course = courses.find((c) => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).send("Course does not exist...");

  // Step 2: Validate input, return 400 if not valid
  const userInput = {
    name: req.body.name,
    enrollment: req.body.enrollment,
  };
  const { error, value } = validateCourse(userInput);
  if (error) return res.status(400).send(error.message);

  // Step 3: Update and return the updated course
  course.name = value.name;
  course.enrollment = value.enrollment;
  res.send(course);
});

app.delete("/api/courses/:id", async (req, res) => {
  // Look up the course
  const course = courses.find((c) => c.id === parseInt(req.params.id));

  // If not found, return 404
  if (!course) return res.status(404).send("Course does not exist...");

  // Delete and return the deleted course
  const index = courses.indexOf(course);
  courses.splice(index, 1);
  res.send(course);
});

app.listen(port, () => console.log(`Listening on port: ${port}`));