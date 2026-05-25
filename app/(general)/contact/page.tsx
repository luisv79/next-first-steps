import { Metadata } from "next";

export const metadata: Metadata = {   
title: "Contact page",
description: "This is the contact page of the website.",
keywords: ["contact", "get in touch", "support"],
};

export default function Contact() {
  return (
   <>
   <span className="text-7xl">Contact page</span>
   </>  
  );
}