import React from 'react';

export default function NavBar() {
  return (
    <nav className="flex justify-between items-center bg-blue-900 text-white p-4">
      <img src="/logo.png" alt="Company Logo" className="h-10" />
      <ul className="flex gap-4">
        <li><a href="#" className="hover:underline">Employees</a></li>
        <li><a href="#" className="hover:underline">Organization</a></li>
      </ul>
    </nav>
  );
}
