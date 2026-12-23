import { lazy } from "react";
import SignIn from "../pages/AuthPages/SignIn";

const routePath = {
  Category: lazy(() => import("../pages/category/Category")),
  SubCategory: lazy(() => import("../pages/subcategory/SubCategory")),
  Home: lazy(() => import("../pages/Dashboard/Home")),
  Sellers: lazy(() => import("../pages/seller/Sellers")),
  Products: lazy(() => import("../pages/product/Products")),
  AddProduct: lazy(() => import("../pages/product/AddProduct")),
  Lots: lazy(() => import("../pages/lots/Lots")),
  AddLot: lazy(() => import("../pages/lots/AddLot")),
  Auctions: lazy(() => import("../pages/Auctions/Auctions")),
  AddAuctions: lazy(() => import("../pages/Auctions/AddAuctions")),
  Abouts: lazy(() => import("../pages/cms/Abouts")),
  AddAbouts: lazy(() => import("../pages/cms/AddAbouts")),
  Terms: lazy(() => import("../pages/cms/Terms")),
  AddTerms: lazy(() => import("../pages/cms/AddTerms")),
  Faqs: lazy(() => import("../pages/cms/Faqs")),
  LotDetails: lazy(() => import("../pages/lots/LotDetails")),
  AuctionDetails: lazy(() => import("../pages/Auctions/AuctionDetails")),
  BuyProduct: lazy(() => import("../pages/buynow/BuyProduct")),
  ProductDetails: lazy(() => import("../pages/product/ProductDetails")),
  GeneralSetting: lazy(() => import("../pages/settings/GeneralSetting")),
  BuyBooking: lazy(() => import("../pages/buynowBooking/BuyBooking")),
  BuyBookingDetails: lazy(
    () => import("../pages/buynowBooking/BuyBookingDetails"),
  ),
  UserList: lazy(() => import("../pages/user/UserList")),
  UserDetails: lazy(() => import("../pages/user/UserDetails")),
  SellProduct: lazy(() => import("../pages/userSellRequest/SellProduct")),
  PrivateSellProduct: lazy(
    () => import("../pages/userSellRequest/PrivateSellProduct"),
  ),
  NotFound: lazy(() => import("../pages/NotFound")),
  BidHistory: lazy(() => import("../pages/Auctions/BidHistory")),
  ProductInfo: lazy(() => import("../pages/cms/ProductInfo")),
  AddProductInfo: lazy(() => import("../pages/cms/AddProductInfo")),
  PrivacyPolicy: lazy(() => import("../pages/cms/PrivacyPolicy")),
  AddPrivacyPolicy: lazy(() => import("../pages/cms/AddPrivacyPolicy")),
  TransactionHistory: lazy(() => import("../pages/payment/TransactionHistory")),
  Blogs: lazy(() => import("../pages/blog/Blogs")),
  AddBlog: lazy(() => import("../pages/blog/AddBlog")),
  BlogDetails: lazy(() => import("../pages/blog/BlogDetails")),
  Consultations: lazy(() => import("../pages/cms/Consultations")),
  Restorations: lazy(() => import("../pages/cms/Restorations")),
};
// auth route
export const authRoute = [{ path: "/signin", element: <SignIn /> }];

export const routeCollection = [
  {
    path: "dashboard",
    element: <routePath.Home />,
    index: true,
  },

  {
    path: "user",
    element: <routePath.UserList />,
  },
  {
    path: "user-details/:id",
    element: <routePath.UserDetails />,
  },

  {
    path: "category",
    element: <routePath.Category />,
  },
  {
    path: "sub-category/:id",
    element: <routePath.SubCategory />,
  },

  {
    path: "seller",
    element: <routePath.Sellers />,
  },
  {
    path: "product",
    element: <routePath.Products />,
  },
  {
    path: "product-details/:id",
    element: <routePath.ProductDetails />,
  },
  {
    path: "add-product",
    element: <routePath.AddProduct />,
  },
  {
    path: "lot",
    element: <routePath.Lots />,
  },
  {
    path: "setting",
    element: <routePath.GeneralSetting />,
  },
  {
    path: "lot-details/:id",
    element: <routePath.LotDetails />,
  },
  {
    path: "add-lot",
    element: <routePath.AddLot />,
  },
  {
    path: "auction",
    element: <routePath.Auctions />,
  },
  {
    path: "buy-now",
    element: <routePath.BuyProduct />,
  },
  {
    path: "sell-product-request",
    element: <routePath.SellProduct />,
  },
  {
    path: "private-sell-request",
    element: <routePath.PrivateSellProduct />,
  },
  {
    path: "buy-now-order",
    element: <routePath.BuyBooking />,
  },
  {
    path: "buy-now-booking-details/:id",
    element: <routePath.BuyBookingDetails />,
  },
  {
    path: "auction-details/:id",
    element: <routePath.AuctionDetails />,
  },
  {
    path: "add-auction",
    element: <routePath.AddAuctions />,
  },
  {
    path: "about",
    element: <routePath.Abouts />,
  },
  {
    path: "add-about",
    element: <routePath.AddAbouts />,
  },
  {
    path: "policy",
    element: <routePath.PrivacyPolicy />,
  },
  {
    path: "add-policy",
    element: <routePath.AddPrivacyPolicy />,
  },
  {
    path: "product-info",
    element: <routePath.ProductInfo />,
  },
  {
    path: "add-product-info",
    element: <routePath.AddProductInfo />,
  },
  {
    path: "terms",
    element: <routePath.Terms />,
  },
  {
    path: "add-term",
    element: <routePath.AddTerms />,
  },
  {
    path: "faq",
    element: <routePath.Faqs />,
  },

  {
    path: "winner-history",
    element: <routePath.BidHistory />,
  },
  {
    path: "transactions",
    element: <routePath.TransactionHistory />,
  },
  {
    path: "blog",
    element: <routePath.Blogs />,
  },
  {
    path: "add-blog",
    element: <routePath.AddBlog />,
  },
  {
    path: "edit-blog/:id",
    element: <routePath.AddBlog />,
  },
  {
    path: "blog/:id",
    element: <routePath.BlogDetails />,
  },
  {
    path: "consultation",
    element: <routePath.Consultations />,
  },

  {
    path: "restorations",
    element: <routePath.Restorations />,
  },
  {
    path: "*",
    element: <routePath.NotFound />,
  },
];
