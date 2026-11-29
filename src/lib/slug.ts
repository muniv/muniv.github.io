export function slugify(text: string): string {
	return text
		.normalize('NFC')
		.trim()
		.toLowerCase()
		.replace(/[\s/?#%&]+/g, '-')
		.replace(/^-+|-+$/g, '');
}
