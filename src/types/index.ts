import React from "react";

export interface HighlightOptions {
  textColor?: string;
  highlightColor?: string;
}

export interface TextHighlightProps {
  children: React.ReactNode;
  textColor?: string;
  highlightColor?: string;
}
