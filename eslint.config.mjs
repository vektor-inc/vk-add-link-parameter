import wordpress from '@wordpress/eslint-plugin';
import globals from 'globals';

export default [
	{
		// Match at any depth like the former .eslintignore (e.g. dist/<plugin>/build/).
		// 従来の .eslintignore と同じく、どの深さでも無視する（例: dist/<plugin>/build/）。
		ignores: [
			'**/build/',
			'**/languages/',
			'**/node_modules/',
			'**/vendor/',
		],
	},
	...wordpress.configs.recommended,
	{
		languageOptions: { globals: { ...globals.browser } },
		rules: {
			'@wordpress/no-unsafe-wp-apis': 'off',
			camelcase: 'off',
			// ESLint 9 changed the default of caughtErrors to "all"; keep the previous behavior.
			// Keep ignoreRestSiblings from the recommended config, which this override replaces.
			// ESLint 9 で caughtErrors の既定値が "all" に変わったため、従来の挙動に合わせる。
			// 上書きで消える recommended の ignoreRestSiblings も引き継ぐ。
			'no-unused-vars': [
				'error',
				{ ignoreRestSiblings: true, caughtErrors: 'none' },
			],
		},
	},
];
