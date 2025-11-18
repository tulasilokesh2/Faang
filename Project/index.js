const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();

app.set("view engine", "pug");

app.use(express.static(__dirname + "/general"));
app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/general/form.html");

});

app.post("/add-new-contact", async (req, res) => {
  const { name, mobile, email, course } = req.body;

  if (!name || !mobile || !email || !course) {
    // return res.sendFile(__dirname + "/general/fileds.html");
    return res.redirect("/fileds.html");
  }
  const data = await fs.promises.readFile("students.txt");
  console.log(data.toString())
  const allStudents = JSON.parse(data.toString());

  allStudents.push(req.body);
  await fs.promises.writeFile("students.txt", JSON.stringify(allStudents));
  res.redirect("/students");
});

app.get("/students", async (req, res) => {
  const data = await fs.promises.readFile("students.txt");
  const allStudents = JSON.parse(data.toString());
  res.render("students", { students: allStudents });
});

app.post("/filter-by-name", async (req, res) => {
  const data = await fs.promises.readFile("students.txt");
  const allStudents = JSON.parse(data.toString());
  const { name } = req.body;
  const matchedStudents = allStudents.filter((student) =>
    student.name.toLowerCase().includes(name.toLowerCase())
  );
  console.log(matchedStudents);
  res.render("students", { students: matchedStudents });
});

app.post("/filter-by-contact", async (req, res) => {
  const data = await fs.promises.readFile("students.txt");
  const allStudents = JSON.parse(data.toString());
  const { mobile } = req.body;
  const matchedStudents = allStudents.filter((student) =>
    student.mobile.toLowerCase().includes(mobile.toLowerCase())
  );
  console.log(matchedStudents);
  res.render("students", { students: matchedStudents });
});

app.post("/filter-by-course", async (req, res) => {
  const data = await fs.promises.readFile("students.txt");
  const allStudents = JSON.parse(data.toString());
  const { course } = req.body;
  const matchedStudents = allStudents.filter((student) =>
    student.course.toLowerCase().includes(course.toLowerCase())
  );
  console.log(matchedStudents);
  res.render("students", { students: matchedStudents });
});

app.listen(3000, () => {
  console.log(`Server running successfully at http://localhost:3000`);
});