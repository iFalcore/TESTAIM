import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
	route("/login", "routes/login.tsx"),
	route("/logout", "routes/logout.tsx"),
	layout("routes/authenticatedLayout.tsx", [
		index("routes/dashboard/dashboard.tsx"),
		// route("/settings", "routes/settings/index.tsx")
	]),
	route("/auth/x/callback", "routes/auth/x.callback.tsx"),
] satisfies RouteConfig;
