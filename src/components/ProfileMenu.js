import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { NavDropdown } from "react-bootstrap";
import { base } from "viem/chains";
import { useDisconnect, useEnsName } from "wagmi";

import { AccountAvatar } from "./AccountOwner";

import { ENS_UNIVERSAL_RESOLVER, shortAddress } from "../utils/ens";

// Top-right account menu shown once a wallet is connected
const ProfileMenu = ({ account }) => {

	const { disconnect } = useDisconnect();

	const { data: name } = useEnsName({
		address: account,
		chainId: base.id,
		universalResolverAddress: ENS_UNIVERSAL_RESOLVER,
	});

	const label = name || shortAddress(account);

	return (
		<NavDropdown
			align="end"
			id="navbar-profile-dropdown"
			className="navbar-profile-menu"
			title={
				<span className="d-flex align-items-center">
					<AccountAvatar
						address={account}
						name={name}
						size={28} />
					<span className="navbar-profile-name ms-2">{label}</span>
				</span>
			}>
			<NavDropdown.Item as={Link} to="/profile">
				{"My Profile"}
			</NavDropdown.Item>
			<NavDropdown.Item as={Link} to={`/profile/${account.toLowerCase()}`}>
				{"Public Profile"}
			</NavDropdown.Item>
			<NavDropdown.Item
				href={`https://basescan.org/address/${account}`}
				target="_blank"
				rel="noopener noreferrer nofollow">
				{"View on BaseScan"}
			</NavDropdown.Item>
			<NavDropdown.Divider />
			<NavDropdown.Item onClick={() => disconnect()}>
				{"Disconnect"}
			</NavDropdown.Item>
		</NavDropdown>
	);

};

ProfileMenu.propTypes = {
	account: PropTypes.string.isRequired,
};

export default ProfileMenu;
