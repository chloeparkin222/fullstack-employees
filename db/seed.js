import db from "#db/client";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
   const employees = [
    { name: "Sandy", birthday: "1998-03-12", salary: 72000 },
    { name: "Liam", birthday: "1995-11-02", salary: 81000 },
    { name: "Mila", birthday: "2000-07-21", salary: 60000 },
    { name: "Chloe", birthday: "1993-03-01", salary: 95000 },
    { name: "Luis", birthday: "1999-07-27", salary: 68000 },
    { name: "Ethan", birthday: "1996-05-08", salary: 77000 },
    { name: "Alma", birthday: "1994-12-19", salary: 88000 },
    { name: "Antonio", birthday: "2001-04-05", salary: 59000 },
    { name: "Amelia", birthday: "1997-10-27", salary: 74000 },
    { name: "James", birthday: "1992-08-16", salary: 102000 },
  ];

  for (let i = 0; i < employees.length; i++) {
  const employee = employees[i];

  await db.query(
    "INSERT INTO employees (name, birthday, salary) VALUES ($1, $2, $3)",
    [employee.name, employee.birthday, employee.salary]
  );
}
}
