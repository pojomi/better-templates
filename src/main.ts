import {
	type App,
	MarkdownView,
	Plugin,
} from 'obsidian';

const propertyInputSelector = "div.metadata-property-value div.multi-select-container div.multi-select-input";

export default class BetterTemplates extends Plugin {
	private propertyInputObserver?: MutationObserver;

	focusTemplate(mode: "source" | "preview", container: HTMLElement): boolean {
		if (mode !== "preview") return false;
		const input = container.querySelector<HTMLElement>(propertyInputSelector);
		input?.focus();
		return !!input && container.doc.activeElement === input;
	}

	private insertTemplate() {
		this.propertyInputObserver?.disconnect();
		const app = this.app as App & {
			commands: { executeCommandById: (id: string) => boolean };
		};
		const view = app.workspace.getActiveViewOfType(MarkdownView);
		const file = view?.file;
		if (!view || !file || !app.commands.executeCommandById("insert-template")) return;

		const container = view.containerEl;
		const observer = new MutationObserver(records => {
			if (view.file !== file || app.workspace.getActiveViewOfType(MarkdownView) !== view) {
				observer.disconnect();
				return;
			}

			const input = container.querySelector(propertyInputSelector);
			if (!input) return;
			const properties = input.closest('.metadata-container') ?? input.closest('.metadata-property-value');
			const propertiesChanged = records.some(record =>
				properties?.contains(record.target)
				|| Array.from(record.addedNodes).some(node => node.contains(input)),
			);

			if (propertiesChanged && this.focusTemplate("preview", container)) observer.disconnect();
		});
		observer.observe(container, { childList: true, subtree: true, attributes: true, characterData: true });
		this.propertyInputObserver = observer;
	}

	onload() {
		this.addRibbonIcon('layout-template', 'Better Templates', () => this.insertTemplate());

		this.addCommand({
			id: 'apply-better-template',
			name: 'Apply Better Template to active note',
			hotkeys: [{ modifiers: ['Alt', 'Shift'], key: 'T' }],
			callback: () => this.insertTemplate(),
		});
	}

	onunload() {
		this.propertyInputObserver?.disconnect();
	}
}
