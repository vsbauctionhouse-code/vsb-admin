import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect } from 'react'
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { Button, Card } from 'antd';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router';
import EmptyPage from '../../components/common/EmptyPage';
import parse from 'html-react-parser';
import { Loader } from '../../utils/Loader';
import { getProductInfo } from '../../feature/cms/ProductInfoSlice';


function ProductInfo() {
  const capitalize = (str) => str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { productInfo, isLoading } = useSelector((state) => state.productInfos)
  const { transportCost, purchaseInfo, contactInfo } = productInfo || {}

  useEffect(() => {
    dispatch(getProductInfo())
  }, []);

  console.log("productInfo", productInfo)
  return (
    <section>
      <PageBreadcrumb pageTitle="Product More Info" />
      {productInfo ? <div className='flex justify-end'>
        <Button type="primary" className="mb-4" icon={<Plus />} onClick={() => navigate(`/add-product-info?add=${false}`)}>Edit Info</Button>
      </div> : null}
      <Card className="flex justify-center min-h-20 bg-gray-100 ">
        {isLoading ? <Loader /> : !productInfo ?
          <div className="max-w-200 bg-white p-8 mt-6 rounded-md shadow-sm text-center py-24">
            <EmptyPage />
            <div className='text-center'>
              <Button type="primary" className="mb-4" icon={<Plus />} onClick={() => navigate(`/add-product-info?add=${true}`)}>Add Info</Button>
            </div>
          </div> :
          <div>
            {/* Content Section */}
            <div className="bg-white p-4 mt-2 rounded-md shadow-sm">
              <p className='font-bold text-xl mb-3'>Transport Cost</p>
              {parse(transportCost || "")}
            </div>
            <div className="bg-white p-4 mt-2 rounded-md shadow-sm">
              <p className='font-bold text-xl mb-3'>Purchase Info</p>
              {parse(purchaseInfo || "")}
            </div>
            <div className="bg-white p-4 mt-2 rounded-md shadow-sm">
              <p className='font-bold text-xl mb-3'>Contact Info</p>
              {parse(contactInfo || "")}
            </div>
          </div>}
      </Card>
    </section>
  );

}
export default ProductInfo