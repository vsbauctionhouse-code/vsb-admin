import { combineReducers } from "@reduxjs/toolkit";
import categoryReducer from "../feature/category/CategorySlice";
import subCategoryReducer from "../feature/category/SubCategorySlice";
import sellerReducer from "../feature/seller/SellerSlice";

import productReducer from "../feature/product/ProductSlice";
import lotReducer from "../feature/lots/LotSlice";
import auctionReducer from "../feature/auction/AuctionSlice";
import aboutReducer from "../feature/cms/AboutSlice";
import termsReducer from "../feature/cms/TermSlice";
import faqReducer from "../feature/cms/FaqSlice";
import buyProductReducer from "../feature/buyProduct/BuyProductSlice";
import settingReducer from "../feature/setting/SettingSlice";
import buyBookingReducer from "../feature/buyProduct/BuyProductBookingSlice";
import usersReducer from "../feature/user/customerSlice";
import sellProductReducer from "../feature/buyProduct/SellProductSlice";
import privateSellReducer from "../feature/buyProduct/PrivateSellSlice";
import bidReducer from "../feature/auction/BidSlice";
import dashboardReducer from "../feature/dashboard/DashboardSlice";
import productInfoReducer from "../feature/cms/ProductInfoSlice";
import privacyReducer from "../feature/cms/PrivacySlice";
import transactionReducer from "../feature/transaction/transactionSlice";
import blogReducer from "../feature/blog/blogSlice";
import consultationReducer from "../feature/consultation/consultationSlice";

const rootReducer = combineReducers({
  dashboards: dashboardReducer,
  categories: categoryReducer,
  subCategories: subCategoryReducer,
  sellers: sellerReducer,
  products: productReducer,
  lots: lotReducer,
  auctions: auctionReducer,
  abouts: aboutReducer,
  terms: termsReducer,
  privacies: privacyReducer,
  faqs: faqReducer,
  buyProducts: buyProductReducer,
  sellProducts: sellProductReducer,
  privateSellRequests: privateSellReducer,
  buyBookings: buyBookingReducer,
  settings: settingReducer,
  users: usersReducer,
  bids: bidReducer,
  productInfos: productInfoReducer,
  transactions: transactionReducer,
  blogs: blogReducer,
  consultations: consultationReducer,
});

export default rootReducer;
