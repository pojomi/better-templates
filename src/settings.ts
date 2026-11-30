import { App, PluginSettingTab, Setting } from 'obsidian';
import BetterTemplates from './main';

export interface MyPluginSettings {
	mySetting: string;
}

export const DEFAULT_SETTINGS: MyPluginSettings = {
	mySetting: 'default',
};
