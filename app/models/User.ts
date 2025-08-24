import type { IDocumentSession } from "ravendb";
import ravendb from "~/database/ravendb";

type Opts = {
	dbSession?: IDocumentSession;
	closeSession?: boolean;
};

export class User {
	constructor(
		public id: string,
		public email: string,
		public name: string,
		public createdAt: Date,
		public security: {
			twoFactorAuthEnabled: boolean;
		} = {
			twoFactorAuthEnabled: false,
		},
		public accounts: { [key: string]: boolean } = {
			github: false,
			x: true
		}
	) {}

	static async create(
		user: User,
		opts: Opts = { closeSession: true }
	): Promise<User> {
		const session = opts.dbSession ?? ravendb.openSession();
		await session.store<User>(user);
		await session.saveChanges();
		if (opts.closeSession) session.dispose();
		return user;
	}

	static async findById(
		id: string,
		opts: Opts = { closeSession: true }
	): Promise<User | null> {
		const session = opts.dbSession ?? ravendb.openSession();
		const user = await session.load<User>(id);
		if (opts.closeSession) session.dispose();
		return user;
	}
}
