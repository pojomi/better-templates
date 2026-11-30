import {
	Plugin,
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	MyPluginSettings,
} from './settings';

export default class BetterTemplates extends Plugin {
	settings!: MyPluginSettings;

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
		await this.loadSettings();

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

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<MyPluginSettings>,
		);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
