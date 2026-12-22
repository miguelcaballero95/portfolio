export interface Project {
  name: string;
  type: string;
  description: string;
  stack: string;
  details: string;
  images: string[];
  website: string;
  github: string;
}

export const projects = [
  {
    name: 'StallSpot',
    type: "Academic / Capstone Project",
    description: "Full-stack platform that replaces spreadsheets and messages for coordinating vendors at markets, craft fairs and food festivals, with organizer and vendor roles and an approval workflow for stand applications.",
    stack: "Laravel, React, Inertia, MySQL, Pest, Playwright, GitHub Actions",
    details: "Role-based access control separates Organizer and Vendor permissions: organizers create events, define stand inventory, upload event maps, and approve or reject vendor applications; vendors browse events and apply to specific stands. A relational schema tracks events, stands, and applications to prevent double-booking at the database level. Payment processing is intentionally out of scope — the focus is the application and management workflow.",
    images: [
      '/images/stallspot/home.webp',
      '/images/stallspot/register.webp',
    ],
    website: 'https://rich-darkgoldenrod-reindeer-95.hostingersite.com/',
    github: 'https://github.com/miguelcaballero95/capstone-project'
  },
  {
    name: "Makerteca",
    type: "Professional Project · Hacedores",
    description: "Online platform with a catalog of maker activities tied to the school curriculum, organized by subject and grade level to make Maker/STEAM classes quick to run. Used by 500+ registered users across 30 institutions.",
    stack: "WordPress, PHP, MySQL",
    details: "Built as the sole developer at Hacedores, from data model to launch. The platform is used by 500+ registered users across 30 institutions.",
    images: [
      '/images/makerteca/home.webp',
      '/images/makerteca/login.webp',
      '/images/makerteca/activities.webp',
      '/images/makerteca/curso.webp',
      '/images/makerteca/profile.webp',
    ],
    website: 'https://makerteca.com',
    github: ''
  },
  {
    name: "Gravity Forms to Jobber Integration",
    type: "Client Project",
    description:
      "A WordPress plugin that automatically creates requests in Jobber whenever a client submits a Gravity Forms entry, eliminating manual data entry.",
    stack: "WordPress, PHP, Gravity Forms, Jobber GraphQL API",
    details:
      "Built a custom WordPress plugin for a client whose business ran on Jobber CRM. When a customer submitted a Gravity Forms entry, the plugin used Jobber's GraphQL API to automatically create a corresponding request (or other entity) in Jobber — removing the need to manually re-enter form submissions. Also built an admin interface allowing the client to map each Gravity Forms field to its corresponding Jobber entity field, so the integration could adapt as his forms changed without needing code updates.",
    images: [],
    website: "",
    github: "",
  },
];