import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About page",
  description: "This is the about page of the website.",
  keywords: ["about", "information", "details"],
};


export default function About() {
  return (
   <>
   <span className="text-7xl">About page</span>
   </>
  );
}