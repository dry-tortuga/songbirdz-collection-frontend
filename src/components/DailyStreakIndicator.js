import React, { useEffect, useState } from "react";

import { useWalletContext } from "../contexts/wallet";

import binosOff from "../images/binos-off.svg";
import binosOn from "../images/binos-on.svg";

// Compact "daily streak" binos indicator with a countdown tooltip
const DailyStreakIndicator = () => {

	const { currentUser } = useWalletContext();

	const tracker = currentUser?.dailyStreakTracker;

	const hasIdentifiedToday = Boolean(tracker?.today);

	const [countdownText, setCountdownText] = useState(null);

	useEffect(() => {

		let now = new Date();

		const endDatePlus1 = new Date(+now);

		endDatePlus1.setUTCHours(24, 0, 0, 0);

		const recheckDailyStreakTimer = () => {

			now = new Date();

			// Find the distance between now and the count down date
			const distance = endDatePlus1 - now;

			// Time calculations for hours and minutes
			const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
			const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

			if (distance < 0) {

				setCountdownText("Daily Streak: please refresh the page to see status for the next day :)");

			} else if (hasIdentifiedToday) {

				setCountdownText(`Daily Streak (Complete): ${hours}h ${minutes}m left until the start of the next day...`);

			} else {

				setCountdownText(`Daily Streak (Missing): ${hours}h ${minutes}m left to identify a new bird today!`);

			}

		};

		recheckDailyStreakTimer();

		const countdownInterval = setInterval(recheckDailyStreakTimer, 5000);

		return () => clearInterval(countdownInterval);

	}, [hasIdentifiedToday]);

	return (
		<div
			className="d-flex align-items-center"
			title={countdownText || undefined}>
			<img
				alt=""
				className="me-1"
				title={countdownText || undefined}
				src={hasIdentifiedToday ? binosOn : binosOff}
				style={{ width: 40, height: 40 }} />
			<span className={hasIdentifiedToday ? "text-info fw-bold fs-5" : "text-muted fw-bold fs-5"}>
				{hasIdentifiedToday ? tracker.login_streak : 0}
			</span>
		</div>
	);

};

export default DailyStreakIndicator;
