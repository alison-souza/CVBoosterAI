import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 py-4 mt-10 border-t">
      <div className="container mx-auto flex flex-col sm:flex-row justify-center items-center gap-2 text-sm">
        <span>Criado por Alison Souza |</span>

        <a
          href="https://www.linkedin.com/in/alison-souza-dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-blue-600 hover:underline"
        >
          <FaLinkedin /> LinkedIn
        </a>

        <span>|</span>

        <a
          href="https://github.com/alison-souza"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-gray-800 hover:underline"
        >
          <FaGithub /> GitHub
        </a>
      </div>
    </footer>
  );
}
