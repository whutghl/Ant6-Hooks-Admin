import { Switch } from "antd";
import { connect } from "react-redux";
import { setThemeConfig } from "@/redux/modules/global/action";
import { GlobalState } from "@/redux/interface";

interface SwitchDarkProps {
	themeConfig: GlobalState["themeConfig"];
	setThemeConfig: (config: GlobalState["themeConfig"]) => void;
}

const SwitchDark: React.FC<SwitchDarkProps> = ({ setThemeConfig, themeConfig }: SwitchDarkProps) => {
	const onChange = (checked: boolean) => {
		setThemeConfig({ ...themeConfig, isDark: checked });
	};

	return (
		<Switch
			className="dark"
			defaultChecked={themeConfig.isDark}
			checkedChildren={<>🌞</>}
			unCheckedChildren={<>🌜</>}
			onChange={onChange}
		/>
	);
};

const mapStateToProps = (state: { global: GlobalState }) => ({ themeConfig: state.global.themeConfig });
const mapDispatchToProps = { setThemeConfig };
export default connect(mapStateToProps, mapDispatchToProps)(SwitchDark);
