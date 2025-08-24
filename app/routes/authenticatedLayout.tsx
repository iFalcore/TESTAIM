import type React from "react";
import { Outlet, redirect, type LoaderFunctionArgs } from "react-router";
import { sessionStorage } from "~/auth/session.server";
import { AppSidebar } from "~/components/app-sidebar";
import { SiteHeader } from "~/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "~/components/ui/sidebar"

export async function loader({ request }: LoaderFunctionArgs) {
	try {
		const session = await sessionStorage.getSession(
			request.headers.get("Cookie")
		);

		if (!session.data || !session.has("data") || !session.id) {
			return redirect("/login?error=x_auth_failed");
		}
		// If no user returned, redirect to login
		return null;
	} catch (error) {
		// Authentication failed - redirect to login with error
		console.error("X authentication error:", error);
		return redirect("/login?error=x_auth_failed");
	}
}

export default function AuthenticatedLayout() {
	return (
		<div className="authenticated-layout">
			<SidebarProvider
			    style={
			        {
			          "--sidebar-width": "calc(var(--spacing) * 72)",
			          "--header-height": "calc(var(--spacing) * 12)",
			        } as React.CSSProperties
			      }
			    >
			      <AppSidebar variant="inset" />
			      <SidebarInset>
			        <SiteHeader />
							<main className="app-content">
								<div className="container">
									<Outlet />
								</div>
							</main>
						</SidebarInset>
					</SidebarProvider>
				</div>
	);
}
