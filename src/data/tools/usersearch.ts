import type { Tool } from "@/types";

export const userSearch: Tool = {
  slug: "usersearch",
  name: "UserSearch",
  shortDescription: "Username, email and phone research across integrated data sources",
  description: [
    "UserSearch is a web-based OSINT platform for investigators researching usernames, email addresses and phone numbers across integrated public and premium data sources. The platform provides case management and reporting to organise findings.",
    "Some username searches work without an account. Full platform access requires an account, and premium data is paid. Source coverage varies; corroborate results before attributing a profile or record to a person.",
  ],
  category: "osint",
  subcategory: "username",
  icon: "Search",
  website: "https://usersearch.com/",
  openSource: false,
  difficulty: "beginner",
  platforms: ["web"],
  tags: ["osint", "username", "email", "phone", "premium data"],
  status: "needs-review",
  lastUpdated: "2026-12-13",
  installation: [
    {
      platform: "web",
      method: "hosted",
      title: "Use the hosted platform",
      kind: "recommended",
      description: "Open the homepage in a browser to access search options. No local installation is required.",
      notes: ["Full platform access requires an account; premium data is paid."],
      official: true,
      sourceUrl: "https://usersearch.com/",
    },
  ],
  commands: [],
  useCases: [
    {
      title: "Username investigation",
      description: "Research public accounts associated with a username and review possible matches.",
    },
    {
      title: "Identifier research",
      description: "Research an email address or phone number using the sources available to your account.",
    },
  ],
  tips: [
    "Record the source and date of a finding so it can be checked independently.",
    "Use the platform within the scope of your investigation and the applicable source terms.",
  ],
  relatedTools: ["sherlock", "theharvester", "spiderfoot"],
  references: [
    {
      label: "UserSearch homepage",
      url: "https://usersearch.com/",
      note: "Search types, integrated data sources, case management and reporting.",
    },
  ],
};
