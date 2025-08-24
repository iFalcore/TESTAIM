export default class Billing {
	constructor(
		public id: string,
		public userId: string,
		public stripeCustomerId: string,
		public creditsAvailable: number = 0,
		public subscription: string
	) {}
}
