import { Authenticator } from "remix-auth";
import { xStrategy } from "./x.server";

export type AuthenticatedUser = {
	userId: string;
};

export let authenticator = new Authenticator<AuthenticatedUser>();
authenticator.use(xStrategy);