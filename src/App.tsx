import React from 'react';
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import EmployeeList from "./components/EmployeeList";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans">
      <NavBar />
      <Header />
      <EmployeeList />
      <Footer />
    </div>
  );
}
