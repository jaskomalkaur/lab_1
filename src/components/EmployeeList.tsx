import React, { useEffect, useState } from "react";
import { EmployeeData } from "../types";

export default function EmployeeList() {
  const [data, setData] = useState<EmployeeData>({});

  useEffect(() => {
    fetch("/employees.json")
      .then((res) => res.json())
      .then((json: EmployeeData) => setData(json));
  }, []);

  return (
    <main className="p-4">
      <h2 className="text-xl font-semibold mb-4">Employee Directory</h2>
      {Object.entries(data).map(([dept, names]) => (
        <div key={dept} className="border p-4 mb-2 rounded">
          <h4 className="font-bold">{dept}</h4>
          <ul className="list-disc pl-6">
            {names.map((name, i) => (
              <li key={i}>{name}</li>
            ))}
          </ul>
        </div>
      ))}
    </main>
  );
}
