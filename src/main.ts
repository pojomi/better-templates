import {
	Editor,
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
			editorCallback: (editor: Editor) => {
				const pos = { ch: 2, line: 2 };
				editor.setCursor(pos);				
			}
		}),

		// This adds a settings tab so the user can configure various aspects of the plugin
		this.addSettingTab(new SampleSettingTab(this.app, this));
	}

	onunload() {}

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
