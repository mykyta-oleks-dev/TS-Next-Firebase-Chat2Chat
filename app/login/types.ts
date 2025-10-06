export const fields = [
	'email',
	'password',
] as const;

export type Inputs = {
	[K in (typeof fields)[number]]: string;
};

export type Errors = Partial<Inputs>;

export type FormState = Inputs & { errors: Errors };
