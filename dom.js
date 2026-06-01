const nameInput = document.getElementById("StudentName");
const markInput = document.getElementById("StudentMark");
const SubmitButton = document.getElementById("SubmitButton");
const results = document.getElementById("results");
const StudentList = document.getElementById("StudentList");

let students = [];

SubmitButton.addEventListener('click', () => {
  const name = nameInput.value.trim();
  const mark = parseInt(markInput.value);

  if (!name) {
    results.innerHTML = 'Error: Please enter a valid name';
    return;
  }

  if (isNaN(mark) || mark < 0 || mark > 100) {
    results.innerHTML = 'Enter a valid mark: Mark must be 0-100';
    return;
  }

  let grade;
  if (mark >= 80) grade = 'Distinction';
  else if (mark >= 70) grade = 'Merit';
  else if (mark >= 50) grade = 'Pass';
  else grade = 'Fail';

  results.textContent = `${name}: ${mark})`;

  const student = {
    id: Date.now(),
    name: name,
    mark: mark
  };

  students.push(student);

  const li = document.createElement('li');
  li.textContent = `${name} - ${mark}`;

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.classList.add('delete-button');


  deleteButton.addEventListener('click', () => {
    if (confirm('Are you sure you want to delete this student?')) {

      students = students.filter((student) => student.id !== student.id);

      li.remove();

      console.log('Student deleted');
    } else {
      console.log('Delete cancelled');
    }
  });

  li.appendChild(deleteButton);
  StudentList.appendChild(li);

  nameInput.value = '';
  markInput.value = '';
});