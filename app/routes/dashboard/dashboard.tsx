import type { Route } from "./+types/dashboard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard - Enfusion AI" },
    { name: "description", content: "Access your AIMs from the dashboard" },
  ];
}

export default function DashboardPage() {
	return (
		<div>
			<h1>Dashboard</h1>
		</div>
	);
}