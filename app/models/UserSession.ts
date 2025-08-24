import type { IDocumentSession } from "ravendb";
import ravendb from "~/database/ravendb";

type Opts = {
	dbSession?: IDocumentSession;
	closeSession?: boolean;
	includeUser?: boolean;
};

export class UserSession {
	constructor(
		public id: string,
		public userId: string,
		public data: any,
		public expiresAt: Date | undefined,
		public ipAddress: string
	) {}

	static async findById(
		id: string,
		opts: Opts = { closeSession: true, includeUser: true }
	): Promise<UserSession | null> {
		const session = opts.dbSession ?? ravendb.openSession();
		const userSession = await session
			.include("userId")
			.load<UserSession>(id);
		if (opts.closeSession) session.dispose();
		return userSession;
	}
}
