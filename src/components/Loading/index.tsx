import { Spin } from "antd";
import "./index.less";

interface LoadingProps {
	tip?: string;
}

const Loading: React.FC<LoadingProps> = ({ tip = "Loading" }) => {
	return <Spin tip={tip} size="large" className="request-loading" />;
};

export default Loading;
