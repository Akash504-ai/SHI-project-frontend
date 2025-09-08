"use client";
import React from "react";
import { Button } from "../components/ui/moving-border";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import { motion } from "motion/react"; 
import { cn } from "@/lib/utils";
import { PlaceholdersAndVanishInput } from "../components/ui/placeholders-and-vanish-input";
import { useId } from "react";
import { AnimatedTooltip } from "../components/ui/animated-tooltip"
import Navbar from "@/common/Navbar";

export default function HomePage() {
  const words = [
    "Next Milestone",
    "Perfect Role",
    "SuccessJourney",
    "Big Opportunity",
  ];

  const placeholders = [
    "Find your Dream Internship",
    "Find your Perfect Role",
    "Find your Future Career",
    "Find your Dream Opportunity",
  ];

  const people = [
    {
      id: 1,
      name: "John Doe",
      designation: "Software Engineer",
      image:
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=3387&q=80",
    },
    {
      id: 2,
      name: "Robert Johnson",
      designation: "Product Manager",
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 3,
      name: "Jane Smith",
      designation: "Data Scientist",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 4,
      name: "Emily Davis",
      designation: "UX Designer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 5,
      name: "Tyler Durden",
      designation: "Soap Developer",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=3540&q=80",
    },
    {
      id: 6,
      name: "Dora",
      designation: "The Explorer",
      image:
        "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=3534&q=80",
    },
  ];

  const handleChange = (e) => console.log(e.target.value);

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  return (
    <div className="relative flex flex-col items-center gap-8 text-center px-4 mt-70">
      {/* Make Navbar fixed on top so it's always visible */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* Add top padding equal to navbar height */}
      <div className="pt-[80px] flex flex-col items-center gap-8 w-full">
        {/* Top Button */}
        <Button
          borderRadius="1.75rem"
          className="px-6 sm:px-8 py-2 sm:py-3 bg-white dark:bg-slate-900 text-black dark:text-white border border-neutral-200 dark:border-slate-800 text-sm sm:text-base"
        >
          No. 1 Internship Recommendation Platform
        </Button>

        {/* Animated Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={cn(
            "max-w-4xl text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold leading-snug tracking-tight text-zinc-700 dark:text-zinc-100 mt-[-35px]"
          )}
          layout
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF9933] via-[#000080] to-[#138808]">
            Search, Apply & Get your
          </span>
          <ContainerTextFlip
            words={words}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold"
          />
        </motion.h1>

        {/* Animated Tooltip */}
        <div className="flex flex-row items-center justify-center mb-10 w-full max-w-4xl">
          <AnimatedTooltip items={people} />
          <p className="text-zinc-700 dark:text-zinc-300 ml-5" style={{ fontWeight: 450 }}>
            So many people have connected with us!
          </p>
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-300 mt-[-25px]"
        >
          Our{" "}
          <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#FF9933] via-[#000080] to-[#138808]">
            AI-powered engine
          </span>{" "}
          matches your education, skills, and interests with the{" "}
          <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#FF9933] via-[#000080] to-[#138808]">
            best internships
          </span>
          . Simple, fast, and fully personalized — built to help you grow.
        </motion.p>

        {/* Search Bar */}
        <div className="w-full max-w-xl mt-4">
          <PlaceholdersAndVanishInput
            placeholders={placeholders}
            onChange={handleChange}
            onSubmit={onSubmit}
          />
        </div>

        {/* Features Section */}
        <FeaturesSectionDemo />
      </div>
    </div>
  );
}

/* ---------------- Features Section ---------------- */
export function FeaturesSectionDemo() {
  return (
    <div className="py-20 lg:py-40">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-800 dark:text-white">
          Our Features & Benefits
        </h2>
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Explore the powerful tools and services designed to help you succeed.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-2 max-w-7xl mx-auto">
        {grid.map((feature) => (
          <div
            key={feature.title}
            className="relative bg-gradient-to-b dark:from-neutral-900 from-neutral-100 dark:to-neutral-950 to-white p-6 rounded-3xl overflow-hidden"
          >
            <Grid size={20} />
            <p className="text-base font-bold text-neutral-800 dark:text-white relative z-20">
              {feature.title}
            </p>
            <p className="text-neutral-600 dark:text-neutral-400 mt-4 text-base font-normal relative z-20">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const grid = [
  {
    title: "HIPAA and SOC2 Compliant",
    description:
      "Our applications are HIPAA and SOC2 compliant, your data is safe with us, always.",
  },
  {
    title: "Automated Social Media Posting",
    description:
      "Schedule and automate your social media posts across multiple platforms to save time and maintain a consistent online presence.",
  },
  {
    title: "Advanced Analytics",
    description:
      "Gain insights into your social media performance with detailed analytics and reporting tools to measure engagement and ROI.",
  },
  {
    title: "Content Calendar",
    description:
      "Plan and organize your social media content with an intuitive calendar view, ensuring you never miss a post.",
  },
  {
    title: "Audience Targeting",
    description:
      "Reach the right audience with advanced targeting options, including demographics, interests, and behaviors.",
  },
  {
    title: "Social Listening",
    description:
      "Monitor social media conversations and trends to stay informed about what your audience is saying and respond in real-time.",
  },
  {
    title: "Customizable Templates",
    description:
      "Create stunning social media posts with our customizable templates, designed to fit your brand's unique style and voice.",
  },
  {
    title: "Collaboration Tools",
    description:
      "Work seamlessly with your team using our collaboration tools, allowing you to assign tasks, share drafts, and provide feedback in real-time.",
  },
];

/* ---------------- Grid Pattern ---------------- */
export const Grid = ({ pattern, size }) => {
  const p =
    pattern ??
    Array.from({ length: 5 }, () => [
      Math.floor(Math.random() * 4) + 7,
      Math.floor(Math.random() * 6) + 1,
    ]);

  return (
    <div className="pointer-events-none absolute left-1/2 top-0 -ml-20 -mt-2 h-full w-full [mask-image:linear-gradient(white,transparent)]">
      <div className="absolute inset-0 bg-gradient-to-r [mask-image:radial-gradient(farthest-side_at_top,white,transparent)] dark:from-zinc-900/30 from-zinc-100/30 to-zinc-300/30 dark:to-zinc-900/30 opacity-100">
        <GridPattern
          width={size ?? 20}
          height={size ?? 20}
          x="-12"
          y="4"
          squares={p}
          className="absolute inset-0 h-full w-full mix-blend-overlay dark:fill-white/10 dark:stroke-white/10 stroke-black/10 fill-black/10"
        />
      </div>
    </div>
  );
};

export function GridPattern({ width, height, x, y, squares, ...props }) {
  const patternId = useId();

  return (
    <svg aria-hidden="true" {...props}>
      <defs>
        <pattern
          id={patternId}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={`M.5 ${height}V.5H${width}`} fill="none" />
        </pattern>
      </defs>
      <rect
        width="100%"
        height="100%"
        strokeWidth={0}
        fill={`url(#${patternId})`}
      />
      {squares && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([x, y]) => (
            <rect
              strokeWidth="0"
              key={`${x}-${y}`}
              width={width + 1}
              height={height + 1}
              x={x * width}
              y={y * height}
            />
          ))}
        </svg>
      )}
    </svg>
  );
}
