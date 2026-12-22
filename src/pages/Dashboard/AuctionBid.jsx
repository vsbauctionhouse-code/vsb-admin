import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";
import { useSelector } from "react-redux";
import { Card } from "antd";

const AuctionBid = () => {
    const { auctionBids } = useSelector((state) => state.dashboards);

    const chartData = useMemo(() => {
        return {
            names: auctionBids?.map((item) => item?.auctionName),
            values: auctionBids?.map((item) => item?.totalBids),
        };
    }, [auctionBids]);

    const option = useMemo(() => ({
        title: {
            text: "Auction Bids",
            left: "center",
        },
        tooltip: {
            trigger: "axis",
        },
        xAxis: {
            type: "category",
            data: chartData.names,
            axisLabel: {
                rotate: 20, // better for long names
            },
        },
        yAxis: {
            type: "value",
            name: "Total Bids",
        },
        series: [
            {
                name: "Bids",
                type: "bar",
                data: chartData.values,
                barWidth: "40%",
                itemStyle: {
                    borderRadius: [6, 6, 0, 0],
                },
            },
        ],
    }), [chartData]);

    return <Card>

        <ReactECharts option={option} style={{ height: 400 }} />
    </Card>
};

export default AuctionBid;