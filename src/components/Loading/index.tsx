import { Spin } from "antd";
import "./index.less";

interface LoadingProps {
	description?: string;
}

const Loading: React.FC<LoadingProps> = ({ description = "Loading" }: LoadingProps) => {
	return <Spin description={description} size="large" className="request-loading" />;
};

export default Loading;
