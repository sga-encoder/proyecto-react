import React from "react";

export type NavSubItem = {
  name: string;
  path: string;
  pro?: boolean;
  new?: boolean;
  _shortcutKey?: string;
};

export type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: NavSubItem[];
  _shortcutKey?: string;
};

export interface SectionSideBarProps {
  items: NavItem[];
  title: string;
}
