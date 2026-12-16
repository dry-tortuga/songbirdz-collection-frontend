import React from "react";
import PropTypes from "prop-types";
import { ConnectButton } from "@rainbow-me/rainbowkit";

import DailyStreakIndicator from "./DailyStreakIndicator";

import { useWalletContext } from "../contexts/wallet";

const ConnectWalletButton = ({ className, showDailyStreak = false }) => {

	const { account } = useWalletContext();

	return (
		<div className={`connect-wallet-btn d-flex align-items-center ${className || ""}`}>
			{showDailyStreak && account &&
				<div className="me-2">
					<DailyStreakIndicator />
				</div>
			}
			<ConnectButton />
		</div>
	);

};

ConnectWalletButton.propTypes = {
	className: PropTypes.string,
	showDailyStreak: PropTypes.bool,
};

export default ConnectWalletButton;
