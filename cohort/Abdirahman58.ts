
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Abdirahman",
  location: "Kenya",
  goals: [
    "Become a professional Full Stack Software Engineer",
    "Learn frontend and backend development",
    "Build real-world applications",
    "Improve my programming skills"
  ],
  githubUrl: "https://github.com/Abdirahman58"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
