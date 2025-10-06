export const fields = [
	'name',
	'email',
	'password',
	'confirmPassword',
	'avatarUrl',
] as const;

export type Inputs = {
	[K in (typeof fields)[number]]: string;
};

export type Errors = Partial<Inputs>;

export type FormState = Inputs & { errors: Errors };
