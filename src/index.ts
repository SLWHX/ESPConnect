/**
 * ESPConnect 嘉立创EDA扩展入口
 *
 * 在嘉立创EDA专业版中打开 ESPConnect，查看 ESP32/ESP8266 设备状态。
 * 移植自 https://github.com/thelastoutpostworkshop/ESPConnect
 *
 * 如需了解更多开发细节，请阅读：
 * https://prodocs.lceda.cn/cn/api/guide/
 */
import * as extensionConfig from '../extension.json';

// eslint-disable-next-line unused-imports/no-unused-vars
export function activate(status?: 'onStartupFinished', arg?: string): void {}

export function openESPConnect(): void {
	eda.sys_IFrame.openIFrame('/iframe/index.html', 1200, 800, 'espconnect', {
		title: 'ESPConnect',
		maximizeButton: true,
		minimizeButton: true,
	});
}

export function about(): void {
	eda.sys_Dialog.showInformationMessage(
		eda.sys_I18n.text('ESPConnect v', undefined, undefined, extensionConfig.version),
		eda.sys_I18n.text('About'),
	);
}
