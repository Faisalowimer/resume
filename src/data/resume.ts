import { ResumeData } from "@/types/resume";

function calculateDonationAmount(): string {
    // Base amount from January 2024
    const baseAmount = 18362;
    const monthlyIncrease = 700;

    // Calculate months since January 2024
    const currentDate = new Date();
    const startDate = new Date(2024, 0, 1); // January 1, 2024
    const monthsDiff = (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
        (currentDate.getMonth() - startDate.getMonth());

    // Calculate current amount based on months passed
    const amount = baseAmount + (monthlyIncrease * monthsDiff);

    // Round to nearest thousand and format
    const roundedThousands = Math.ceil(amount / 1000);
    return `$${roundedThousands}K+`;
}

export const resumeData: ResumeData = {
    contact: {
        name: "Faisal Owimer",
        location: "New York, NY",
        phone: "+1-857-756-5572",
        email: "faisal@owimer.co",
        linkedinUrl: "https://www.linkedin.com/in/faisal-owimer/",
        githubUrl: "https://github.com/Faisalowimer",
        personalWebsiteUrl: "https://owimer.co"
    },
    summary: "Product leader and hands-on engineer with 6+ years of experience building and scaling technology products across AI and fintech. Currently lead product and engineering at Goodie AI, helping drive 30x ARR growth and shipping AI-native products weekly. Previously helped scale an investment platform from its first users to $170M AUM. Operate across product strategy, engineering, and commercialization, taking ambiguous problems from discovery to production.",
    experience: [
        {
            title: "Product Manager (Product & Engineering Lead)",
            company: "Goodie AI",
            companyUrl: "https://www.higoodie.com/",
            location: "New York, NY",
            jobSummary: "Lead product and a 12-engineer team building an AI search intelligence and optimization platform used by SteelSeries and global beauty and fashion brands.",
            date: "Feb 2025 – Present",
            description: [
                "Built and scaled the core AI search intelligence platform from 0 to 1, enabling brands to measure visibility, analyze citations, and understand competitive positioning across leading AI models.",
                "Helped drive 30x ARR growth by owning the product lifecycle, from customer discovery and roadmap prioritization to launch, adoption, and iteration.",
                "Expanded the product into emerging markets through Agentic Commerce and Social Optimization, addressing opportunities in AI-powered shopping and social citations.",
                "Led the launch of Goodie 2.0, evolving the platform from analytics to AI-driven action through Goodie Agent, Brand Command, Attribution, MCP integrations, and a complete application redesign.",
                "Modernized the application architecture and introduced agentic engineering workflows using Claude Code, doubling engineering delivery velocity, enabling parallel execution across product squads, and establishing a weekly release cadence.",
                "Unlocked six-figure enterprise deals alongside Sales by leading and completing SOC 2 Type I and Type II compliance and delivering enterprise capabilities, including SSO.",
            ]
        },
        // {
        //     title: "Software Engineer",
        //     company: "Fractal Tech",
        //     companyUrl: "https://fractalbootcamp.com/",
        //     location: "Brooklyn, NY",
        //     jobSummary: "Transitioned to full-stack development, building production-ready applications through intensive bootcamp training in frontend and backend technologies with 1000+ commits and 300+ PRs with >860 hours hands on keyboard.",
        //     date: "Sep 2024 – Present",
        //     description: [
        //         "Developed a range of applications using TypeScript, Next.js, Vite, React, TanStack, Zod, MagicUI, Firebase, Express, WebSocket, OpenAI, Vercel, Netlify, and AWS",
        //         "Automated data scraping, browser workflows, and UI testing with Puppeteer, Storybook, and Vitest for data aggregation, insights, and reducing manual QA",
        //     ]
        // },
        {
            title: "Product Manager",
            company: "Adaptive Investment Solutions",
            companyUrl: "https://adaptive-investments.com/app/home",
            location: "New York, NY",
            jobSummary: "Owned product at an early-stage fintech, taking its investment platform from 0 to 1 and scaling from its first users to $170M AUM.",
            date: "Jun 2020 – May 2024",
            description: [
                "Led end-to-end product discovery, customer interviews, roadmap prioritization, pilot onboarding, and iterative releases to validate early product-market fit.",
                "Owned go-to-market strategy, investor materials, and business operations, contributing to the company's pre-seed fundraising and early growth.",
            ]
        },
        // {
        //     title: "Business Development Manager",
        //     company: "Saudi Modern Factory",
        //     companyUrl: "https://smf.com.sa/",
        //     location: "Riyadh, Saudi Arabia",
        //     jobSummary: "Directed initiatives to increase market share, launch new products, projects, and enhance brand visibility.",
        //     date: "Jun 2016 – Aug 2018",
        //     description: [
        //         // "Exceeded annual sales target by 124% (+$1.6M), acquiring 20 new clients and securing $500K in partnerships",
        //         // "Implemented marketing strategies for website and product catalogs to boost brand visibility and drive sales growth",
        //         // "Negotiated high-value contracts and cultivated client relationships, contributing to long-term revenue growth",
        //     ]
        // }
    ],
    projects: {
        summary: "Independently design, engineer, deploy, and operate products using modern full-stack technologies and AI agents.",
        items: [
            {
                name: "Ihsan",
                url: "https://www.ihsan.tech",
                description: `Built and launched a B2B donation and community management platform for mosques, processing ${calculateDonationAmount()} in donations to date. Built with Next.js, TypeScript, Stripe, and Clerk.`,
            },
            {
                name: "faisal-infra",
                description: "Built shared developer infrastructure, including reusable CI/CD workflows, engineering conventions, Claude Code skills, and agentic development tooling across personal projects.",
            },
        ]
    },
    techStack: [
        "TypeScript", "Next.js", "React", "Node.js", "Tailwind CSS", "PostgreSQL", "Prisma", "REST APIs", "Docker", "AWS", "Python"
    ],
    education: [
        {
            degrees: [{ name: "Full-Stack Development Bootcamp", date: "Dec 2024" }],
            school: "Fractal Tech",
            location: "Brooklyn, NY",
        },
        {
            degrees: [
                { name: "M.S. Finance", date: "2020", honors: "Dean's List" },
                { name: "M.S. International Business", date: "2019" },
            ],
            school: "Hult International Business School",
            location: "Boston, MA",
        },
        {
            degrees: [{ name: "B.S. Business Administration, Finance", date: "2016", honors: "Dean's List" }],
            school: "Alfaisal University",
            location: "Riyadh, Saudi Arabia",
        }
    ]
};
