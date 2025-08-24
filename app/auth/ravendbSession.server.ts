import { createSessionStorage, type Cookie } from "react-router";
import { CONSTANTS } from "ravendb";
import ravendb from "~/database/ravendb";
import { UserSession } from "../models/UserSession";

/**
 * Creates a RavenDB-based session storage.
 */
export function createRavenDBSessionStorage({ cookie }: { cookie: Cookie }) {
	// Create and initialize the RavenDB document store

	return createSessionStorage({
		cookie,
		async createData(data, expires) {
			const session = ravendb.openSession();
			const userSession = new UserSession(
				" ",
				data.userId,
				{
					provider: data.authProvider,
					accessToken: data.accessToken,
					refreshToken: data.refreshToken,

				},
				expires,
				"<to-add>"
			);
			await session.store<UserSession>(userSession);
			const metadata = session.advanced.getMetadataFor(userSession);

			// Set the '@expires' metadata property with the expiration date in UTC format
			if (expires) {
				metadata[CONSTANTS.Documents.Metadata.EXPIRES] =
					expires?.toISOString();
			}

			await session.saveChanges();
			session.dispose();
			return userSession.id;
		},

		async readData(id: string) {
			const session = ravendb.openSession();
			const doc = await session.load<UserSession>(id);
			if (!doc) return null;

			// Check expiration
			if (doc.expiresAt && new Date(doc.expiresAt) < new Date()) {
				await session.delete<UserSession>(doc);
				await session.saveChanges();
				session.dispose();
				return null;
			}
			
			return doc;
		},

		async updateData(id, data, expires) {
			const session = ravendb.openSession();
			let doc = await session.load<UserSession>(id);
			if (!doc) return;

			doc.data = {
				provider: data.auth_provider,
				accessToken: data.user.accessToken,
				refreshToken: data.user.refreshToken,
			};
			doc.expiresAt = expires;

			await session.saveChanges();
			session.dispose();
		},

		async deleteData(id) {
			const session = ravendb.openSession();
			await session.delete<UserSession>(id);
			await session.saveChanges();
			session.dispose();
		},
	});
}
