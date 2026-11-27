import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    phone: ""
  });

  const loadStudents = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.log("Backend connection failed");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        alert("Registration failed");
        return;
      }

      setForm({ name: "", email: "", course: "", phone: "" });
      await loadStudents();
      alert("Student registered successfully!");
    } catch (error) {
      alert("Unable to register student");
    }
  };

  const editStudent = async (student) => {
    const name = prompt("Enter Student Name", student.name);
    if (name === null) return;

    const email = prompt("Enter Email", student.email);
    if (email === null) return;

    const course = prompt("Enter Course", student.course);
    if (course === null) return;

    const phone = prompt("Enter Phone Number", student.phone);
    if (phone === null) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${student.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, course, phone })
        }
      );

      if (!response.ok) {
        alert("Update failed");
        return;
      }

      await loadStudents();
      alert("Student updated successfully!");
    } catch (error) {
      alert("Unable to update student");
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        alert("Delete failed");
        return;
      }

      await loadStudents();
    } catch (error) {
      alert("Unable to delete student");
    }
  };

  const filteredStudents = students.filter((student) =>
    student.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>EduManage Pro</h2>
        <p>Smart Student Management</p>
        <h3>Dashboard</h3>
        <p>Students</p>
        <p>Management</p>
      </aside>

      <main className="main">
        <h1>Student Dashboard</h1>
        <p>Manage your student records easily.</p>

        <div className="stats">
          <div className="stat-card">
            <h3>Total Students</h3>
            <h1>{students.length}</h1>
          </div>

          <div className="stat-card">
            <h3>Courses</h3>
            <h1>{new Set(students.map(s => s.course)).size}</h1>
          </div>
        </div>

        <section className="panel">
          <h2>Register New Student</h2>

          <form onSubmit={handleSubmit}>
            <input
              placeholder="Student Name"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />

            <input
              placeholder="Course"
              required
              value={form.course}
              onChange={e => setForm({ ...form, course: e.target.value })}
            />

            <input
              placeholder="Phone Number"
              required
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />

            <button type="submit">Register Student</button>
          </form>
        </section>

        <section className="panel">
          <h2>Student Records</h2>

          <input
            placeholder="Search student by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Phone</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.phone}</td>
                  <td>
                    <button onClick={() => editStudent(student)}>
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;