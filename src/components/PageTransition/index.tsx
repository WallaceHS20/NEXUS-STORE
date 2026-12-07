"use client";

import { ViewTransition } from "react";

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  return <ViewTransition>{children}</ViewTransition>;
}
