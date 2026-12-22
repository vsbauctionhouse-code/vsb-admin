import { useDispatch } from 'react-redux';

import { useSelector } from "react-redux";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { getBids, getCounters, getLiveAuction, getRecentData, getRevenue } from "../../feature/dashboard/DashboardSlice";
import AuctionBid from "./AuctionBid";
import CountData from "./CountData";
import { useEffect } from "react";
import AuctionRevenue from './AuctionRevenue';
import LiveAuction from './LiveAuction';
import RecentSellRequest from './RecentSellRequest';
import RecentSoldProduct from './RecentSoldProduct';

export default function Home() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCounters({}));
    dispatch(getRecentData({}));
    dispatch(getLiveAuction({}));
    dispatch(getBids({}));
    dispatch(getRevenue({}));
  }, [dispatch])


  return (
    <>
      <PageMeta
        title="VSB | Admin"
        description="VSB Admin"
      />
      <PageBreadcrumb pageTitle="Dashboard" />
      <div className="col-span-12">
        <CountData />
      </div>
      <div className="grid grid-cols-12 gap-4 mt-3 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-6">
          <AuctionBid />
        </div>
        <div className="col-span-12 xl:col-span-6">
          <AuctionRevenue />
        </div>
        <div className="col-span-12 xl:col-span-12">
          <LiveAuction />
        </div>

        <div className="col-span-12 space-y-6 xl:col-span-12">
          <RecentSellRequest />
        </div>
        {/* <div className="col-span-12 xl:col-span-6">
          <RecentSoldProduct />
        </div> */}
      </div>
    </>
  );
}
