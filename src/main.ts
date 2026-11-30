import {
	Notice,
	Plugin,
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	MyPluginSettings,
	SampleSettingTab,
} from './settings';

export default class BetterTemplates extends Plugin {
	settings!: MyPluginSettings;

	async onload() {
		await this.loadSettings();

		this.addRibbonIcon('layout-template', 'Better Templates', (_evt: MouseEvent) => {
			new Notice('This is a notice!');
		});

		this.addCommand({
			id: 'apply-better-template',
			name: 'Apply Better Template to active note',
			editorCallback: (_, MarkdownPreviewView) => {
				const container = MarkdownPreviewView.app.workspace.containerEl;
				const propertyKeyInput = container.querySelector<HTMLInputElement>("div.metadata-property-value div.multi-select-container div.multi-select-input");
				console.log(propertyKeyInput);
				propertyKeyInput?.focus();
			}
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
