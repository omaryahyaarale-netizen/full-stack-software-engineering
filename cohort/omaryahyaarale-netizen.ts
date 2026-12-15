interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Omar Arale",
  location: "GARISSA, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Learn TypeScript and JavaScript",
    "Build websites and applications"
  ],
  githubUrl: "https://github.com/omaryahyaarale-netizen"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}, and I want to ${member.goals[0].toLowerCase()}.`;
}

console.log(introduce(member));