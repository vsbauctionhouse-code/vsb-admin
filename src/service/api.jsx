import axiosInstance from "./axiosInterceptors";

export const apiRoute = {
  authUrl: {
    loginUrl: "/login",
    profileUrl: "/profile",
  },
  categoryUrl: {
    getCategory: "/all-category",
    addCategory: "/add-category",
    editCategory: "/update-category",
    deleteCategory: "/delete-category",
  },
  subCategoryUrl: {
    getSubCategory: "/all-sub-category",
    addSubCategory: "/add-sub-category",
    editSubCategory: "/update-sub-category",
    deleteSubCategory: "/delete-sub-category",
  },
  sellerUrl: {
    getSeller: "/all-seller",
    addSeller: "/add-seller",
    editSeller: "/update-seller",
    deleteSeller: "/delete-seller",
  },
  productUrl: {
    getProduct: "/all-products",
    getProductList: "/product-list",
    addProduct: "/add-product",
    editProduct: "/update-product-Details",
    productById: "/product-Details",
    deleteProduct: "/delete-product",
    toggleProduct: "/update-product-status",
  },
  lotUrl: {
    getLots: "/all-lots",
    getLotList: "/lot-list",
    addLot: "/add-lot",
    toggleStatus: "/update-lot-status",
    lotById: "/lot-details",
    editLot: "/update-lot",
    deleteLot: "/delete-lot",
  },

  auctionUrl: {
    getAuction: "/get-all-Auction",
    addAuction: "/add-auction",
    toggleAuctionStatus: "/update-auction-status",
    auctionById: "/auction-details",
    editAuction: "/update-auction",
    deleteAuction: "/delete-auction",
  },
  termsUrl: {
    getTerms: "/getTerms",
    addTerms: "/addTerms",
    editTerms: "/updateTerms",
  },
  policyUrl: {
    privacyPolicy: "/privacy-and-policy",
  },
  aboutUrl: {
    getAbout: "/getAbout",
    addAbout: "/addAbout",
    editAbout: "/updateAbout",
  },
  faqUrl: {
    getFaq: "/getFaq",
    addFaq: "/addFaq",
    editFaq: "/editFaq",
    deleteFaq: "/deleteFaq",
  },
  buyNowUrl: {
    getBuyNow: "/buyNow",
    addBuyNow: "/add-buyNow",
    editBuyNow: "/update-buyNow",
    deleteBuyNow: "/delete-buyNow",
  },
  buyNowBookingUrl: {
    getBuyNowBooking: "/buyNow-booking",
    getBuyNowBookingById: "/booking-details",
  },
  userUrl: {
    getUser: "/user-list",
    getUserById: "/user-details",
    getUserStatus: "/user-status",
  },
  settingUrl: {
    getSetting: "/general-setting",
    addSetting: "/add-general-setting",
    editSetting: "/update-general-setting",
  },
  userSellUrl: {
    getUserSellProduct: "/user-selling-products",
    deleteRequestPermanent: "/delete-request",
    updateRequestStatus: "/sell-request-status",
  },
  privateSellUrl: {
    getPrivateSellRequests: "/private-selling",
    deletePrivateSellRequest: "/delete-private-selling",
  },

  bidUrl: {
    stopBid: "/stop-bid",
    bitHistory: "winners",
  },
  dashboardUrl: {
    counters: "/count-data",
    recents: "/recent-data",
    liveAuction: "/live-auction",
    auctionBid: "/bids-auction",
    auctionRevenue: "/auction-revenue",
  },
  productInfoUrl: {
    getProductInfo: "/list-detail",
    addProductInfo: "/add-list-detail",
    editProductInfo: "/update-list-detail",
  },
  paymentUrl: {
    getTransaction: "/payment-history",
  },
  blogUrl: {
    addBlog: "/add-blog",
    getBlog: "/get-blog",
    updateBlog: "/update-blog",
    getBlogById: "/get-blog-by-id",
  },
  contactUrl: {
    getRestoration: "/user-restorations",
    getConsultation: "/user-consultations",
  },
};

//  authentication
export const adminLogin = (data) =>
  axiosInstance.post(apiRoute.authUrl.loginUrl, data);

//profile info
export const fetchProfileDetails = () =>
  axiosInstance.get(apiRoute.authUrl.profileUrl);

//USER
export const fetchUser = ({ limit, current, searchParams }) =>
  axiosInstance.get(apiRoute.userUrl.getUser, {
    params: { pageSize: limit, currentPage: current, searchData: searchParams },
  });
export const fetchUserById = (id) =>
  axiosInstance.get(apiRoute.userUrl.getUserById, { params: { userId: id } });
export const editUserStatus = (body) =>
  axiosInstance.put(apiRoute.userUrl.getUserStatus, body);

//Category
export const fetchCategory = (searchData) =>
  axiosInstance.get(apiRoute.categoryUrl.getCategory, {
    params: { searchData },
  });
export const CreateCategory = (body) =>
  axiosInstance.post(apiRoute.categoryUrl.addCategory, body);
export const updateCategory = (body) =>
  axiosInstance.put(apiRoute.categoryUrl.editCategory, body);
export const removeCategory = (id) =>
  axiosInstance.delete(apiRoute.categoryUrl.deleteCategory, { params: { id } });

//Sub Category
export const fetchSubCategory = ({ id, searchData }) =>
  axiosInstance.get(apiRoute.subCategoryUrl.getSubCategory, {
    params: { categoryId: id, searchData },
  });
export const CreateSubCategory = (body) =>
  axiosInstance.post(apiRoute.subCategoryUrl.addSubCategory, body);
export const updateSubCategory = (body) =>
  axiosInstance.put(apiRoute.subCategoryUrl.editSubCategory, body);
export const removeSubCategory = (id) =>
  axiosInstance.delete(apiRoute.subCategoryUrl.deleteSubCategory, {
    params: { id },
  });

//Seller
export const fetchSeller = (searchData) =>
  axiosInstance.get(apiRoute.sellerUrl.getSeller, { params: { searchData } });
export const CreateSeller = (body) =>
  axiosInstance.post(apiRoute.sellerUrl.addSeller, body);
export const updateSeller = (body) =>
  axiosInstance.put(apiRoute.sellerUrl.editSeller, body);
export const removeSeller = (id) =>
  axiosInstance.delete(apiRoute.sellerUrl.deleteSeller, {
    data: { sellerId: id },
  });

//Products
export const fetchProduct = ({ limit, current, searchData, categoryId }) =>
  axiosInstance.get(apiRoute.productUrl.getProduct, {
    params: { pageSize: limit, currentPage: current, searchData, categoryId },
  });

export const fetchProductList = ({ catId, subCatId }) =>
  axiosInstance.get(apiRoute.productUrl.getProductList, {
    params: { categoryId: catId || "", subCategoryId: subCatId || "" },
  });
export const CreateProduct = (body) =>
  axiosInstance.post(apiRoute.productUrl.addProduct, body);
export const updateProduct = (body) =>
  axiosInstance.put(apiRoute.productUrl.editProduct, body);
export const removeProduct = (id) =>
  axiosInstance.delete(apiRoute.productUrl.deleteProduct, {
    data: { productId: id },
  });
export const productById = (id) =>
  axiosInstance.get(apiRoute.productUrl.productById, { params: { id } });
export const toggleProduct = (id) =>
  axiosInstance.put(apiRoute.productUrl.toggleProduct, {}, { params: { id } });

//Lots
export const fetchLots = ({ limit, current, searchData }) =>
  axiosInstance.get(apiRoute.lotUrl.getLots, {
    params: { pageSize: limit, currentPage: current, searchData },
  });

export const fetchLotList = () => axiosInstance.get(apiRoute.lotUrl.getLotList);

export const CreateLot = (body) =>
  axiosInstance.post(apiRoute.lotUrl.addLot, body);
export const UpdateLot = (body) =>
  axiosInstance.put(apiRoute.lotUrl.editLot, body);
export const toggleLotStatus = (id) =>
  axiosInstance.put(apiRoute.lotUrl.toggleStatus, {}, { params: { id } });
export const lotById = (id) =>
  axiosInstance.get(apiRoute.lotUrl.lotById, { params: { id } });
export const deleteLotParmanent = (id) =>
  axiosInstance.delete(apiRoute.lotUrl.deleteLot, { data: { lotId: id } });

//Auction
export const fetchAuction = ({ limit, current, searchData, status }) =>
  axiosInstance.get(apiRoute.auctionUrl.getAuction, {
    params: { pageSize: limit, currentPage: current, searchData, type: status },
  });
export const CreateAuction = (body) =>
  axiosInstance.post(apiRoute.auctionUrl.addAuction, body);
export const updateAuction = (body) =>
  axiosInstance.put(apiRoute.auctionUrl.editAuction, body);
export const updateAuctionStatus = (id) =>
  axiosInstance.put(
    apiRoute.auctionUrl.toggleAuctionStatus,
    {},
    { params: { id } },
  );
export const auctionById = (id) =>
  axiosInstance.get(apiRoute.auctionUrl.auctionById, { params: { id } });
export const auctionDeleteParmanent = (id) =>
  axiosInstance.delete(apiRoute.auctionUrl.deleteAuction, {
    data: { auctionId: id },
  });

//About
export const fetchAbouts = () => axiosInstance.get(apiRoute.aboutUrl.getAbout);
export const CreateAbouts = (body) =>
  axiosInstance.post(apiRoute.aboutUrl.addAbout, body);
export const updateAbouts = (body) =>
  axiosInstance.put(apiRoute.aboutUrl.editAbout, body);

//Terms
export const fetchTerms = () => axiosInstance.get(apiRoute.termsUrl.getTerms);
export const CreateTersm = (body) =>
  axiosInstance.post(apiRoute.termsUrl.addTerms, body);
export const updateTerms = (body) =>
  axiosInstance.put(apiRoute.termsUrl.editTerms, body);

//Privacy Policy
export const fetchPrivacy = () =>
  axiosInstance.get(apiRoute.policyUrl.privacyPolicy);
export const CreatePrivacy = (body) =>
  axiosInstance.post(apiRoute.policyUrl.privacyPolicy, body);
export const updatePrivacy = (body) =>
  axiosInstance.put(apiRoute.policyUrl.privacyPolicy, body);

//FAQ
export const fetchfaqs = () => axiosInstance.get(apiRoute.faqUrl.getFaq);
export const CreateFaq = (body) =>
  axiosInstance.post(apiRoute.faqUrl.addFaq, body);
export const updateFaq = (body) =>
  axiosInstance.put(apiRoute.faqUrl.editFaq, body);
export const deleteFaq = (id) =>
  axiosInstance.delete(apiRoute.faqUrl.deleteFaq, { params: { id } });

//Buy Now
export const fetchBuyNow = ({ limit, current, searchParams }) =>
  axiosInstance.get(apiRoute.buyNowUrl.getBuyNow, {
    params: { pageSize: limit, currentPage: current, searchData: searchParams },
  });
export const CreateBuyNow = (body) =>
  axiosInstance.post(apiRoute.buyNowUrl.addBuyNow, body);
export const updateBuyNow = (body) =>
  axiosInstance.put(apiRoute.buyNowUrl.editBuyNow, body);
export const deleteBuyNow = (id) =>
  axiosInstance.delete(apiRoute.buyNowUrl.deleteBuyNow, { data: { id } });

//General Setting
export const fetchSetting = () =>
  axiosInstance.get(apiRoute.settingUrl.getSetting);
export const CreateSetting = (body) =>
  axiosInstance.post(apiRoute.settingUrl.addSetting, body);
export const updateSetting = (body) =>
  axiosInstance.put(apiRoute.settingUrl.editSetting, body);

//Buy Now Booking
export const fetchBuyNowBooking = ({ limit, current, searchParams }) =>
  axiosInstance.get(apiRoute.buyNowBookingUrl.getBuyNowBooking, {
    params: { pageSize: limit, currentPage: current, searchData: searchParams },
  });
export const fetchBuyNowBookById = (id) =>
  axiosInstance.get(apiRoute.buyNowBookingUrl.getBuyNowBookingById, {
    params: { bookingId: id },
  });

//Buy Now Booking
export const fetchuserSellUrl = ({ limit, current, searchParams }) =>
  axiosInstance.get(apiRoute.userSellUrl.getUserSellProduct, {
    params: { pageSize: limit, currentPage: current, searchData: searchParams },
  });
export const fetchPrivateSellRequests = ({ limit, current, searchParams }) =>
  axiosInstance.get(apiRoute.privateSellUrl.getPrivateSellRequests, {
    params: { pageSize: limit, currentPage: current, searchData: searchParams },
  });
export const deletePrivateSellRequest = (id) =>
  axiosInstance.delete(apiRoute.privateSellUrl.deletePrivateSellRequest, {
    params: { id },
  });
export const changeSellRequestStatus = (body) =>
  axiosInstance.put(apiRoute.userSellUrl.updateRequestStatus, body);
export const deleteSellRequestPermanent = (id) =>
  axiosInstance.delete(apiRoute.userSellUrl.deleteRequestPermanent, {
    data: { id },
  });

// BID Status
export const stopBid = (body) =>
  axiosInstance.put(apiRoute.bidUrl.stopBid, body);
export const fetchBidHistory = ({ limit, current, searchData }) =>
  axiosInstance.get(apiRoute.bidUrl.bitHistory, {
    params: { pageSize: limit, currentPage: current, searchData },
  });

//Dashboard
export const fetchCountData = () =>
  axiosInstance.get(apiRoute.dashboardUrl.counters);
export const fetchLiveAuction = () =>
  axiosInstance.get(apiRoute.dashboardUrl.liveAuction);
export const fetchAuctionBids = () =>
  axiosInstance.get(apiRoute.dashboardUrl.auctionBid);
export const fetchActionRevenue = () =>
  axiosInstance.get(apiRoute.dashboardUrl.auctionRevenue);
export const fetchRecentdata = () =>
  axiosInstance.get(apiRoute.dashboardUrl.recents);

//Product More Inof
export const fetchProductInfo = () =>
  axiosInstance.get(apiRoute.productInfoUrl.getProductInfo);
export const CreateProductInfo = (body) =>
  axiosInstance.post(apiRoute.productInfoUrl.addProductInfo, body);
export const updateProductInfo = (body) =>
  axiosInstance.put(apiRoute.productInfoUrl.editProductInfo, body);

// Payment history
export const fetchPaymentHistory = ({ limit, current, searchData }) =>
  axiosInstance.get(apiRoute.paymentUrl.getTransaction, {
    params: { pageSize: limit, currentPage: current, searchData },
  });

//Blog
export const fetchBlogs = ({ limit, current }) =>
  axiosInstance.get(apiRoute.blogUrl.getBlog, {
    params: { pageSize: limit, currentPage: current },
  });
export const fetchBlogById = (params) =>
  axiosInstance.get(apiRoute.blogUrl.getBlogById, { params });
export const CreateBlog = (body) =>
  axiosInstance.post(apiRoute.blogUrl.addBlog, body);
export const updateBlog = (body) =>
  axiosInstance.put(apiRoute.blogUrl.updateBlog, body);

//Contact form
export const fetchRestorations = ({ limit, current }) =>
  axiosInstance.get(apiRoute.contactUrl.getRestoration, {
    params: { pageSize: limit, currentPage: current },
  });

export const fetchConsultation = ({ limit, current }) =>
  axiosInstance.get(apiRoute.contactUrl.getConsultation, {
    params: { pageSize: limit, currentPage: current },
  });
