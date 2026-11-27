import React from "react";
import PortfolioClient from "@/components/PortfolioClient";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";

export default function HomePage() {
  return <PortfolioClient profile={profileData} projects={projectsData} />;
}
