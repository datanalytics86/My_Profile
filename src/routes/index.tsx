import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/landing";

export const Route = createFileRoute("/")({ component: LandingPage });
