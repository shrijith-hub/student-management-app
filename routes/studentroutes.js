const express = require('express');
const router = express.Router();

let students = [
    { id: 1, name: 'John Doe', age: 20, dept: 'CSE' },
    { id: 2, name: 'Jane Smith', age: 22, dept: 'ECE' }
];

router.get('/', (req, res) => {
    res.json(students);
})

router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { id:newId, name, age, dept } = req.body;

  students.forEach(student => {
    if (student.id === id) {
      if (newId) student.id = newId;
      if (name) student.name = name;
      if (age) student.age = age;
      if (dept) student.dept = dept;
    }
  });

  res.json({
    message: "Student updated successfully",
    students
  });
});


module.exports = router;
