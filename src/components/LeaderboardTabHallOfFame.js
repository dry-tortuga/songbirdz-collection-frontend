import React from "react";
import PropTypes from "prop-types";
import { Col, Row } from "react-bootstrap";

import SeasonArchive from "./SeasonArchive";

const LeaderboardTabHallOfFame = ({ seasonId, onSeasonChange }) => (
	<Row>
		<Col>
			<SeasonArchive seasonId={seasonId} onChange={onSeasonChange} />
		</Col>
	</Row>
);

LeaderboardTabHallOfFame.propTypes = {
	seasonId: PropTypes.number.isRequired,
	onSeasonChange: PropTypes.func.isRequired,
};

export default LeaderboardTabHallOfFame;
