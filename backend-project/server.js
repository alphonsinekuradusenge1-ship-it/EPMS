require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

/* ================= MYSQL CONNECTION ================= */

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.log("DB Connection Error:", err);
  } else {
    console.log("Connected to EPMS Database");
  }
});

/* ================= AUTH ================= */

/* REGISTER */
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO Users(username,password) VALUES(?,?)",
    [username, hash],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User Registered" });
    }
  );
});

/* LOGIN */
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM Users WHERE username=?",
    [username],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0)
        return res.status(404).json({ message: "User not found" });

      const valid = await bcrypt.compare(
        password,
        result[0].password
      );

      if (!valid)
        return res.status(401).json({ message: "Wrong password" });

      const token = jwt.sign(
        { id: result[0].id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({ token });
    }
  );
});

/* ================= EMPLOYEE (INSERT ONLY) ================= */

app.post("/api/employees", (req, res) => {
  const {
    firstName,
    lastName,
    address,
    position,
    telephone,
    gender,
    hiredDate
  } = req.body;

  const sql = `
    INSERT INTO Employee
    (firstName,lastName,address,position,telephone,gender,hiredDate)
    VALUES (?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [firstName, lastName, address, position, telephone, gender, hiredDate],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Employee Added" });
    }
  );
});

/* ================= DEPARTMENT (INSERT ONLY) ================= */

app.post("/api/departments", (req, res) => {
  const { departmentName } = req.body;

  db.query(
    "INSERT INTO Department(departmentName) VALUES(?)",
    [departmentName],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Department Added" });
    }
  );
});

/* ================= SALARY CRUD ================= */

/* CREATE */
app.post("/api/salaries", (req, res) => {
  const {
    employeeNumber,
    grossSalary,
    totalDeduction,
    netSalary,
    monthOfPayment
  } = req.body;

  const sql = `
    INSERT INTO Salary
    (employeeNumber,grossSalary,totalDeduction,netSalary,monthOfPayment)
    VALUES (?,?,?,?,?)
  `;

  db.query(
    sql,
    [employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Salary Added" });
    }
  );
});

/* READ */
app.get("/api/salaries", (req, res) => {
  db.query("SELECT * FROM Salary", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* UPDATE */
app.put("/api/salaries/:id", (req, res) => {
  const id = req.params.id;
  const { grossSalary, totalDeduction, netSalary } = req.body;

  const sql = `
    UPDATE Salary
    SET grossSalary=?, totalDeduction=?, netSalary=?
    WHERE salaryId=?
  `;

  db.query(
    sql,
    [grossSalary, totalDeduction, netSalary, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Salary Updated" });
    }
  );
});

/* DELETE */
app.delete("/api/salaries/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM Salary WHERE salaryId=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Salary Deleted" });
    }
  );
});

/* ================= REPORTS ================= */
app.get("/api/reports/daily", (req, res) => {
  const sql = `
    SELECT * 
    FROM Salary 
    WHERE DATE(monthOfPayment) = CURDATE()
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});


app.get("/api/reports/weekly", (req, res) => {
  const sql = `
    SELECT * 
    FROM Salary 
    WHERE YEARWEEK(monthOfPayment, 1) = YEARWEEK(CURDATE(), 1)
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});


app.get("/api/reports/monthly", (req, res) => {
  const sql = `
    SELECT * 
    FROM Salary 
    WHERE MONTH(monthOfPayment) = MONTH(CURDATE())
    AND YEAR(monthOfPayment) = YEAR(CURDATE())
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});
/* ================= SERVER START ================= */

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});