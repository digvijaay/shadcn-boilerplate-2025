import { LucideProps } from 'lucide-react';

type NavItem = {
  title: string;
  url: string;
  items?: { title: string; url: string }[];
  icon?: React.ComponentType<LucideProps>;
  isActive?: boolean;
};

type Team = {
  name: string;
  logo: React.ComponentType<LucideProps>;
  plan: string;
};

type Project = {
  name: string;
  url: string;
  icon: React.ComponentType<LucideProps>;
};

type User = {
  name: string;
  email: string;
  avatar: string;
};

// Main type
export type DashboardData = {
  user: User;
  teams: Team[];
  navMain: NavItem[];
  projects: Project[];
};
