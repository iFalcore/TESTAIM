import config from "~/config";
import ravendb from "~/database/ravendb";
import { User } from "../models/User";
import { Twitter2Strategy } from "remix-auth-twitter";
import { TwitterApi } from "twitter-api-v2";

export const xStrategy = new Twitter2Strategy(
	{
		clientID: config.X_CLIENT_ID,
		clientSecret: config.X_CLIENT_SECRET,
		callbackURL: new URL("/auth/x/callback", config.BASE_URL).toString(),
		scopes: ["users.read", "tweet.read", "tweet.write"],
	},
	async ({ tokens }) => {

		console.log("Tokens: ", tokens);
		const userClient = new TwitterApi(tokens.accessToken());
		const currentUser = await userClient.currentUserV2();
		
		console.log("Current User V2: ", currentUser);
		// userClient.
		// const result = await userClient.v2.me({
	    //     "user.fields": ["profile_image_url"],
	    //   });
	      // should handle errors
	      // const { id, username } = result.data;
		// const user = await getUser(tokens.accessToken());

		const session = ravendb.openSession();

		let dbUser = await session
			.query<User>({ collection: "Users" })
			.whereEquals("email", currentUser.data.confirmed_email)
			.singleOrNull();

		if (!dbUser) {
			dbUser = new User(" ", "test@gmail.com", currentUser.data.username, new Date(), {
				twoFactorAuthEnabled: false,
			});
			await session.store<User>(dbUser);
			await session.saveChanges();
		}

		session.dispose();

		return {
			userId: dbUser.id,
			github: {
				accessToken: tokens.accessToken(),
				refreshToken: tokens.hasRefreshToken()
					? tokens.refreshToken()
					: undefined,
			},
		};
	}
);