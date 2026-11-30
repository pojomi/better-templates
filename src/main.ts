import {
	Editor,
	Plugin,
	MarkdownView,
	MarkdownPreviewView,
	MarkdownEditView,
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	MyPluginSettings,
	SampleSettingTab,
} from './settings';

export default class BetterTemplates extends Plugin {
	settings!: MyPluginSettings;

	focusTemplate(view: "source" | "preview"): any {
		switch (view) {
			case "preview": 
				const container: HTMLElement = this.app.workspace.containerEl;
				const propertyKeyInput: HTMLElement | null = container.querySelector<HTMLElement>("div.metadata-property-value div.multi-select-container div.multi-select-input");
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
		}),

			// This adds a settings tab so the user can configure various aspects of the plugin
			this.addSettingTab(new SampleSettingTab(this.app, this));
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
