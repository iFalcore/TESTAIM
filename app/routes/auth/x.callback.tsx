import { redirect, type LoaderFunctionArgs } from "react-router";
import { authenticator } from "~/auth/auth.server";
import { sessionStorage } from "~/auth/session.server";

// This will be called after twitter auth page
export async function loader({ request }: LoaderFunctionArgs) {
  const user = await authenticator.authenticate("twitter2", request);
  
  const session = await sessionStorage.getSession(
    request.headers.get("Cookie")
  );

  session.set("user", user);

  return redirect("/dashboard", {
    headers: {
      "Set-Cookie": await sessionStorage.commitSession(session),
    },
  });
};