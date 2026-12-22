export const auctionStatus = {
  Upcoming: "upcoming",
  Live: "live",
  Past: "past",
}


export const getAuctionStatus = [
  {
    id: 1,
    label: "Upcoming",
    value: auctionStatus.Upcoming
  },
  {
    id: 2,
    label: "Past",
    value: auctionStatus.Past
  },
  {
    id: 2,
    label: "Live",
    value: auctionStatus.Live
  },
]



export const getAuctionStatusColor = (status) => {
  switch (status) {
    case auctionStatus.Upcoming:
      return "#3A9AFF";

    case auctionStatus.Live:
      return "#84B179";

    case auctionStatus.Past:
      return "#E36A6A";

    default:
      return "default";
  }
};

export const BID_STATUS = {
  active: "ACTIVE",
  outbid: "OUTBID",
  won: "WINNER",
  lost: "LOST"
};


export const getBidStatus = (status) => {
  switch (status) {
    case BID_STATUS.outbid:
      return "#D97A2B";
    case BID_STATUS.won:
      return "#6FAF4F";
    case BID_STATUS.lost:
      return "#C44A3A";
    default:
      return "#4C8CE4";
  }
};

