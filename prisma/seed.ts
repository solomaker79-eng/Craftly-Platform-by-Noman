import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash("demo1234", 10);

  const musa = await prisma.user.upsert({
    where: { email: "musa@craftly.io" },
    update: {},
    create: {
      name: "SK Wasif Abdullah Musa",
      email: "musa@craftly.io",
      password: hashedPassword,
      role: "Founder & Visionary",
      location: "Chittagong, Bangladesh",
      bio: "Dreamt of building Bangladesh's own AI ecosystem. Founded Craftly to give every developer the power of AI without depending on foreign APIs.",
      avatar: "https://ui-avatars.com/api/?name=SK+Musa&background=000&color=fff",
      skills: "AI Architecture,Product Vision,Kotlin,System Design",
    },
  });

  const alif = await prisma.user.upsert({
    where: { email: "alif@craftly.io" },
    update: {},
    create: {
      name: "Mahadi Islam Alif",
      email: "alif@craftly.io",
      password: hashedPassword,
      role: "Operations Engineer",
      location: "Chittagong, Bangladesh",
      bio: "Building the future of AI in Bangladesh. Part of the Craftly Robot core team.",
      avatar: "https://ui-avatars.com/api/?name=Mahadi+Alif&background=4f46e5&color=fff",
      skills: "Android,AI Training,UI/UX,Kotlin,Research",
    },
  });

  const anika = await prisma.user.upsert({
    where: { email: "anika@craftly.io" },
    update: {},
    create: {
      name: "Anika Tabassum",
      email: "anika@craftly.io",
      password: hashedPassword,
      role: "UI/UX Designer",
      location: "Chittagong, Bangladesh",
      bio: "Designing intuitive interfaces for AI-powered applications.",
      avatar: "https://ui-avatars.com/api/?name=Anika+T&background=ec4899&color=fff",
      skills: "Figma,UI Design,Motion Design,User Research",
    },
  });

  const nabil = await prisma.user.upsert({
    where: { email: "nabil@craftly.io" },
    update: {},
    create: {
      name: "Nabil Rahman",
      email: "nabil@craftly.io",
      password: hashedPassword,
      role: "Backend Engineer",
      location: "Sylhet, Bangladesh",
      bio: "Building the invisible engine behind Craftly Internet.",
      avatar: "https://ui-avatars.com/api/?name=Nabil+R&background=059669&color=fff",
      skills: "Node.js,PostgreSQL,Docker,API Design",
    },
  });

  // Create some posts
  await prisma.post.createMany({
    data: [
      {
        content:
          "Alhamdulillah, Team Craftly secured 3rd place at the District Level of National Science and Technology Week — promoted to Chittagong Divisional Level! 🏆\n\nThis journey has just begun. We're building something that Bangladesh has never seen before.",
        authorId: musa.id,
      },
      {
        content:
          "🤖 Craftly Robot — Bangladesh's First Homegrown AI. No foreign APIs, no ChatGPT dependence, completely ours! 🚀🇧🇩\n\nBuilt from scratch by a team of passionate Bangladeshi developers.",
        authorId: alif.id,
      },
      {
        content:
          "Launched the Craftly Internet design system today. 120 components, dark mode ready, and optimized for low-bandwidth users in Bangladesh. 🎨\n\nEvery pixel is designed with our users in mind.",
        authorId: anika.id,
      },
      {
        content:
          "Craftly API just handled 50k requests in a single minute during the science fair live demo. Zero downtime. All homegrown infra. 🔥\n\nPerformance is not optional — it's a feature.",
        authorId: nabil.id,
      },
      {
        content:
          "Just shipped a major update to Craftly Internet! New features include:\n\n• Developer portfolios\n• Real-time notifications\n• Improved search with skill filters\n\nThe platform is growing every day. Proud of this team! 💪",
        authorId: musa.id,
      },
    ],
  });

  console.log("Seed data created successfully!");
  console.log("Demo login: alif@craftly.io / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
