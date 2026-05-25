import { Metadata } from "next";

export const metadata: Metadata = {     
title: "Pricing page",
description: "This is the pricing page of the website.",
keywords: ["pricing", "plans", "cost"],
};


export default function Pricing(){
    return (
    <>
    <span className="text-7xl">Pricing page</span>
    </>
);
}