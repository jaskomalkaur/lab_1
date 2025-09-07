import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-200 text-center py-4">
      <p>&copy; Pixell River Financial {new Date().getFullYear()}</p>
    </footer>
  );
}
