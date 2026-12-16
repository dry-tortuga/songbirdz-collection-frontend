// Songbirdz Hall of Fame trophy data, scraped from the on-chain metadata
// (tokenURI) of the Songbirdz Hall of Fame collection on Base:
// https://opensea.io/collection/songbirdz-hall-of-fame
//
// contract: 0x19d1722a7559ab3d41a0a0ee5ff4cebb8c681f03
// Each trophy records a season's top 3 finishers. `art` is the trophy SVG in
// public/hall-of-fame/ and `owner` is the address holding the trophy NFT.

export const HALL_OF_FAME_CONTRACT_ADDRESS =
	"0x19d1722a7559ab3d41a0a0ee5ff4cebb8c681f03";

const JPUNKE = "0x4d389ddfa4984735b6988b2d853522925ee8ec6b";
const ASENDIC = "0x8ba0d7704df6a610f4ce9937d31e0bbc19717311";
const SYREN = "0xa3be825bb9cd4dbdab4a7f599f9294bafbd58174";
const PAESAN = "0x79e47f12fe6382cfb29e8e7dc05c57b5c04cc814";
const ARCTURUS = "0xdf53adbc2fea827c3ea675d3122bec89ccbc1af4";
const THEDEFIFOX = "0x8d57ee867c65231e20aead5040a7c489704eb5f6";

export const HALL_OF_FAME_TROPHIES = [{
	tokenId: 0,
	seasonId: 1,
	place: 1,
	points: 600,
	name: "jpunke",
	species: "Hepatic Tanager",
	art: "Songbirdz Hepatic Tanager.svg",
	owner: JPUNKE,
}, {
	tokenId: 1,
	seasonId: 1,
	place: 2,
	points: 530,
	name: "asendic",
	species: "Double-crested Cormorant",
	art: "Songbirdz Double-crested Cormorant.svg",
	owner: ASENDIC,
}, {
	tokenId: 2,
	seasonId: 1,
	place: 3,
	points: 400,
	name: "syren",
	species: "Wood Duck",
	art: "Songbirdz Wood Duck.svg",
	owner: SYREN,
}, {
	tokenId: 3,
	seasonId: 2,
	place: 1,
	points: 1936,
	name: "paesan",
	species: "Crested Caracara",
	art: "Songbirdz Crested Caracara.svg",
	owner: PAESAN,
}, {
	tokenId: 4,
	seasonId: 2,
	place: 2,
	points: 1436,
	name: "jpunke",
	species: "Barnacle Goose",
	art: "Songbirdz Barnacle Goose.svg",
	owner: JPUNKE,
}, {
	tokenId: 5,
	seasonId: 2,
	place: 3,
	points: 496,
	name: "arcturus",
	species: "Curve-billed Thrasher",
	art: "Songbirdz Curve-billed Thrasher.svg",
	owner: ARCTURUS,
}, {
	tokenId: 6,
	seasonId: 3,
	place: 1,
	points: 2538,
	name: "jpunke",
	species: "Ruff",
	art: "Songbirdz Ruff.svg",
	owner: JPUNKE,
}, {
	tokenId: 7,
	seasonId: 3,
	place: 2,
	points: 1992,
	name: "paesan",
	species: "Lilac-crowned Parrot",
	art: "Songbirdz Lilac-crowned Parrot.svg",
	owner: PAESAN,
}, {
	tokenId: 8,
	seasonId: 3,
	place: 3,
	points: 687,
	name: "arcturus",
	species: "Stygian Owl",
	art: "Songbirdz Stygian Owl.svg",
	owner: ARCTURUS,
}, {
	tokenId: 9,
	seasonId: 4,
	place: 1,
	points: 2620,
	name: "jpunke",
	species: "Island Scrub-Jay",
	art: "Songbirdz Island Scrub-Jay.svg",
	owner: JPUNKE,
}, {
	tokenId: 10,
	seasonId: 4,
	place: 2,
	points: 2045,
	name: "thedefifox",
	species: "Cockatiel",
	art: "Songbirdz Cockatiel.svg",
	owner: THEDEFIFOX,
}, {
	tokenId: 11,
	seasonId: 4,
	place: 3,
	points: 2020,
	name: "paesan",
	species: "Eurasian Skylark",
	art: "Songbirdz Eurasian Skylark.svg",
	owner: PAESAN,
}, {
	tokenId: 12,
	seasonId: 5,
	place: 1,
	points: 3036,
	name: "jpunke",
	species: "Audubon's Oriole",
	art: "Audubon's Oriole.svg",
	owner: JPUNKE,
}, {
	tokenId: 13,
	seasonId: 5,
	place: 2,
	points: 1749,
	name: "paesan",
	species: "Tamaulipas Crow",
	art: "Tamaulipas Crow.svg",
	owner: PAESAN,
}, {
	tokenId: 14,
	seasonId: 5,
	place: 3,
	points: 1680,
	name: "thedefifox",
	species: "Eared Grebe",
	art: "Eared Grebe.svg",
	owner: THEDEFIFOX,
}, {
	tokenId: 15,
	seasonId: 6,
	place: 1,
	points: 1502,
	name: "thedefifox",
	species: "Merlin",
	art: "Merlin.svg",
	owner: THEDEFIFOX,
}, {
	tokenId: 16,
	seasonId: 6,
	place: 2,
	points: 531,
	name: "jpunke",
	species: "Eared Quetzal",
	art: "Eared Quetzal.svg",
	owner: JPUNKE,
}, {
	tokenId: 17,
	seasonId: 6,
	place: 3,
	points: 247,
	name: "paesan",
	species: "Turquoise-fronted Parrot",
	art: "Turquoise-fronted Parrot.svg",
	owner: PAESAN,
}, {
	tokenId: 18,
	seasonId: 7,
	place: 1,
	points: 1030,
	name: "jpunke",
	species: "Roseate Spoonbill",
	art: "Roseate Spoonbill.svg",
	owner: JPUNKE,
}, {
	tokenId: 19,
	seasonId: 7,
	place: 2,
	points: 460,
	name: "thedefifox",
	species: "Wilson's Snipe",
	art: "Wilson's Snipe.svg",
	owner: THEDEFIFOX,
}, {
	tokenId: 20,
	seasonId: 7,
	place: 3,
	points: 311,
	name: "paesan",
	species: "Indian Peafowl",
	art: "Indian Peafowl.svg",
	owner: PAESAN,
}, {
	tokenId: 21,
	seasonId: 8,
	place: 1,
	points: 2385,
	name: "paesan",
	species: "Whiskered Screech-Owl",
	art: "Whiskered Screech-Owl.svg",
	owner: PAESAN,
}, {
	tokenId: 22,
	seasonId: 8,
	place: 2,
	points: 810,
	name: "thedefifox",
	species: "Ring-necked Duck",
	art: "Ring-necked Duck.svg",
	owner: THEDEFIFOX,
}, {
	tokenId: 23,
	seasonId: 8,
	place: 3,
	points: 717,
	name: "jpunke",
	species: "Northern Cardinal",
	art: "Northern Cardinal.svg",
	owner: JPUNKE,
}];

const PLACE_LABELS = { 1: "1st", 2: "2nd", 3: "3rd" };

export const placeLabel = (place) =>
	PLACE_LABELS[place] || `#${place}`;

export const hallOfFameArtSrc = (trophy) =>
	`${process.env.PUBLIC_URL}/hall-of-fame/${encodeURIComponent(trophy.art)}`;

export const hallOfFameForAddress = (address) => {

	if (!address) { return []; }

	const needle = address.toLowerCase();

	return HALL_OF_FAME_TROPHIES
		.filter((trophy) => trophy.owner.toLowerCase() === needle)
		.sort((a, b) => (a.seasonId - b.seasonId) || (a.place - b.place));

};
