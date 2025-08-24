import config from "~/config";
import { createRavenDBSessionStorage } from "./ravendbSession.server";
import { createCookie } from "react-router";

export const userCookie = createCookie("enfusion", {
	sameSite: config.isProduction ? "strict" : "lax", // this helps with CSRF
	path: "/", // remember to add this so the cookie will work in all routes
	httpOnly: true, // for security reasons, make this cookie http only
	secrets: [config.JWT_SECRET], // replace this with an actual secret
	secure: config.isProduction, // enable this in prod only
	maxAge: 60 * 60 * 24 * 7,
});

// export the whole sessionStorage object
export let sessionStorage = createRavenDBSessionStorage({
	cookie: userCookie
});

// you can also export the methods individually for your own usage
export let { getSession, commitSession, destroySession } = sessionStorage;
