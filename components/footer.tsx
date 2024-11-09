"use client";
import { CiMail } from "react-icons/ci";
import { useEffect, useState } from "react";

export default function Footer() {

  return (
    <footer className="bg-gray-800 text-white py-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-sm">
          &copy; 2024 Your Company. All rights reserved.
        </div>
        <div className="flex items-center">
          <CiMail className="mr-2" />
          <a href="mailto:info@yourcompany.com" className="text-sm">
            info@yourcompany.com
          </a>
        </div>
      </div>
    </footer>
  );
}