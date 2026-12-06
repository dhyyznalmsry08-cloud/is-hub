import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
variable: "--font-cairo",
subsets: ["arabic", "latin"],
display: "swap",
});

export const metadata: Metadata = {
title: {
default: "IS Hub | منصة طلاب نظم المعلومات",
template: "%s | IS Hub",
},
description:
"منصة تعليمية متكاملة لطلاب نظم المعلومات، تجمع المقررات والمحاضرات والملخصات والتواصل الطلابي.",
};

export default function RootLayout({
children,
}: Readonly<{
children: React.ReactNode;
}>) {
return (
<html lang="ar" dir="rtl" className={"${cairo.variable} h-full antialiased"}>
<body className="min-h-full flex flex-col font-sans">
{children}
</body>
</html>
);
}