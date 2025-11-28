"use client";
import { Roboto ,ABeeZee} from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";

import NavBar from "@/components/navbar";
import { useEffect } from "react";

const myFont = ABeeZee({
  subsets: ["latin"],
  weight: "400",
});

export default function RootLayout({ children }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle");
  }, []);
  return (
    <html lang="en">
      <body className={`${myFont.className}`}>
        <NavBar></NavBar>
        <div className="container mt-2">{children}</div>
      </body>
    </html>
  );
}
