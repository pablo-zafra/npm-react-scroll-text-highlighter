import React from "react";

export interface HighlightOptions {
  textColor?: string;
  highlightColor?: string;
  start?: string;
  end?: string;
}

export interface TextHighlightProps extends HighlightOptions {
  children: React.ReactNode;
}
