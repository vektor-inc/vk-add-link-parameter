import wordpress from '@wordpress/eslint-plugin';
import globals from 'globals';

export default [
	{ ignores: [ 'build/', 'languages/', 'node_modules/', 'vendor/' ] },
	...wordpress.configs.recommended,
	{
		languageOptions: { globals: { ...globals.browser } },
		rules: {
			'@wordpress/no-unsafe-wp-apis': 'off',
			camelcase: 'off',
			// ESLint 9 changed the default of caughtErrors to "all"; keep the previous behavior.
			// ESLint 9 で caughtErrors の既定値が "all" に変わったため、従来の挙動に合わせる。
			'no-unused-vars': [ 'error', { caughtErrors: 'none' } ],
		},
	},
];
