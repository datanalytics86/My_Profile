import { createFileRoute } from "@tanstack/react-router";
import { CvPage } from "@/components/site/landing";

export const Route = createFileRoute("/cv")({ component: CvPage });
