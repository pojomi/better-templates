import {
	Plugin,
} from 'obsidian';

export default class BetterTemplates extends Plugin {

	focusTemplate(view: "source" | "preview"): any {
		let container: undefined | HTMLElement;
		let propertyKeyInput: undefined | HTMLElement | null;
		switch (view) {
			case "preview": 
				container = this.app.workspace.containerEl;
				propertyKeyInput = container.querySelector<HTMLElement>("div.metadata-property-value div.multi-select-container div.multi-select-input");
				propertyKeyInput?.focus();
				break;
			case "source":
				break;
			default: return;
		}
	}

	async onload() {

		this.addRibbonIcon('layout-template', 'Better Templates', (_evt: MouseEvent) => {
			this.focusTemplate("preview");
		});

		this.addCommand({
			id: 'apply-better-template',
			name: 'Apply Better Template to active note',
			callback: () => this.focusTemplate("preview")
		})
	}

	onunload() { }
}
