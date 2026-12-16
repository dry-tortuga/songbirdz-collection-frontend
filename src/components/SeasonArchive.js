import React from "react";
import PropTypes from "prop-types";
import { Alert, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

import { ARCHIVE_SEASONS } from "../constants/seasons";

import {
	HALL_OF_FAME_TROPHIES,
	hallOfFameArtSrc,
	placeLabel,
} from "../constants/hallOfFame";

import { useWalletContext } from "../contexts/wallet";

import usePointsLeaderboard from "../hooks/usePointsLeaderboard";
import useRarestBirdIds from "../hooks/useRarestBirdIds";

import LeaderboardTable from "./LeaderboardTable";

// Season 8 only: reads the live database until its final top 50 is exported to JSON.
const LiveSeasonTable = ({ season, rarestBirdIds }) => {

	const { account } = useWalletContext();

	const { data } = usePointsLeaderboard({ account, season });

	if (!data) {
		return <i className="fa-solid fa-spinner fa-spin fa-xl" role="status" aria-label="Loading" />;
	}

	return <LeaderboardTable users={data} rarestBirdIds={rarestBirdIds} />;

};

LiveSeasonTable.propTypes = {
	season: PropTypes.number.isRequired,
	rarestBirdIds: PropTypes.objectOf(PropTypes.number),
};

// The top 3 finishers of an archived season, as minted in the Hall of Fame collection
const SeasonTrophies = ({ seasonId }) => {

	const trophies = HALL_OF_FAME_TROPHIES
		.filter((trophy) => trophy.seasonId === seasonId)
		.sort((a, b) => a.place - b.place);

	if (trophies.length === 0) {
		return (
			<p className="leaderboard-note mb-3">
				{"Trophies for this season have not been minted yet."}
			</p>
		);
	}

	return (
		<div className="leaderboard-trophies">
			{trophies.map((trophy) => (
				<Link
					key={trophy.tokenId}
					className="leaderboard-trophy"
					to={`/profile/${trophy.owner}`}
					title={`${trophy.name} · ${trophy.species}`}>
					<img
						className="leaderboard-trophy__art"
						src={hallOfFameArtSrc(trophy)}
						alt=""
						loading="lazy" />
					<span className="leaderboard-trophy__info">
						<span className="leaderboard-trophy__place">
							{`${placeLabel(trophy.place)} place`}
						</span>
						<span className="leaderboard-trophy__name">{trophy.name}</span>
						<span className="leaderboard-trophy__meta">
							{`${trophy.species} · ${trophy.points.toLocaleString()} pts`}
						</span>
					</span>
				</Link>
			))}
		</div>
	);

};

SeasonTrophies.propTypes = { seasonId: PropTypes.number.isRequired };

const SeasonArchive = ({ seasonId, onChange }) => {

	const { account } = useWalletContext();

	const rarestBirdIds = useRarestBirdIds({ account });

	const season = ARCHIVE_SEASONS.find((item) => item.id === seasonId)
		|| ARCHIVE_SEASONS[ARCHIVE_SEASONS.length - 1];

	return (
		<section aria-labelledby="season-archive-heading">
			<h2 id="season-archive-heading">{"Season Archive"}</h2>
			<Form.Select
				className="mb-3 w-auto"
				aria-label="Choose a season"
				value={season.id}
				onChange={(event) => onChange(parseInt(event.target.value, 10))}>
				{ARCHIVE_SEASONS.map((item) => (
					<option key={item.id} value={item.id}>
						{`Season ${item.id}: ${item.title}`}
					</option>
				))}
			</Form.Select>
			<h3 className="h5 mt-2">{"Trophies"}</h3>
			<SeasonTrophies seasonId={season.id} />
			<Alert variant="warning">
				<strong>{`Archive: Season ${season.id} has ended.`}</strong>
				{` Ran from ${season.dates}. Results are final and read-only. `}
				<details className="season-prizes">
					<summary>{"Prizes"}</summary>
					<p className="mb-1 mt-2">{"Accounts with the most Birder Points received:"}</p>
					<ul className="mb-2" style={{ listStyle: "disc" }}>
						{season.prizes.map((prize) => <li key={prize}>{prize}</li>)}
					</ul>
				</details>
			</Alert>
			{season.data
				? <LeaderboardTable key={season.id} users={season.data} rarestBirdIds={rarestBirdIds} />
				: <LiveSeasonTable key={season.id} season={season.id} rarestBirdIds={rarestBirdIds} />
			}
		</section>
	);

};

SeasonArchive.propTypes = {
	seasonId: PropTypes.number.isRequired,
	onChange: PropTypes.func.isRequired,
};

export default SeasonArchive;