import { useEffect, useState } from "react";

import { fetchLifeListLeaderboard } from "../utils/data";

const SIZE = 500;

// Map of address (lowercase) -> the account's rarest bird ID. Reuses the Life
// List leaderboard so every leaderboard table can show the same avatars.
const useRarestBirdIds = ({ account } = {}) => {

	const [rarestBirdIds, setRarestBirdIds] = useState(null);

	useEffect(() => {

		const fetch = async () => {

			const users = await fetchLifeListLeaderboard(account, SIZE);

			const map = {};

			(users || []).forEach((user) => {
				if (user.rarest_bird_id !== null && user.rarest_bird_id !== undefined) {
					map[user.address.toLowerCase()] = user.rarest_bird_id;
				}
			});

			setRarestBirdIds(map);

		};

		fetch();

	}, [account]);

	return rarestBirdIds;

};

export default useRarestBirdIds;
