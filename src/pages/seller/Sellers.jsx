import React, { useEffect, useState } from 'react';
import { Button, Card, Dropdown, Avatar, Image, Menu, Space, Table, Tag, Input, Select, Spin } from 'antd';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { useDispatch, useSelector } from 'react-redux';
import { deleteCategory, getCategory } from '../../feature/category/CategorySlice';
import { Edit, EllipsisVertical, Mail, Phone, Search, Trash } from 'lucide-react';
import { useNavigate } from 'react-router';
import AddSeller from './AddSeller';
import { deleteSeller, getSeller, setSearchParams } from '../../feature/seller/SellerSlice';
import DefaultImage from "../../assets/png/user-default.jpg"
import EmptyPage from '../../components/common/EmptyPage';
import { Loader } from '../../utils/Loader';
const { Meta } = Card;

const Sellers = () => {
  const dispatch = useDispatch()
  const [value, setValue] = useState(null);
  const { sellerList, isLoading, searchData } = useSelector((state) => state.sellers);

  useEffect(() => {
    dispatch(getSeller(searchData));
  }, [searchData])


  const handleDelete = async (id) => {
    const resultAction = await dispatch(deleteSeller(id));
    if (deleteSeller.fulfilled.match(resultAction)) {
      await dispatch(getSeller({}));
    } else {
      console.error("delete feature ");
    }
  };




  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchParams(value));
    }, 1000);

    return () => clearTimeout(timer);
  }, [value]);

  function handleSearch(e) {
    setValue(e.target.value);
  }

  if (isLoading) {
    return <div className='flex justify-center min-h-400'>
      <Spin size='medium' />
    </div>
  }

  return (
    <section>
      <PageBreadcrumb pageTitle="Seller List" />
      <div className='flex justify-end mb-4 z-999'>
        <Space>
          <Input allowClear onChange={handleSearch} suffix={<Search size={16} color='gray' />} placeholder='Search' />
          <AddSeller add={true} />
        </Space>
      </div>
      <div className="page_content">
        <div className={sellerList?.length != 0 && !isLoading && `grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4`}>
          {sellerList?.length === 0 ? <EmptyPage /> : isLoading ? <Loader /> : sellerList.map((item, index) => (<Card
            key={item._id}
            hoverable
            cover={
              <img
                draggable={false}
                alt="seller"
                className='aspect-[2/1.5] w-full object-cover'
                src={item.sellerPhoto || DefaultImage}
                onError={(e) => e.currentTarget.src = DefaultImage}
              />
            }

          >
            <Meta
              title={item.sellerName}
              description={<div className='relative'>
                <p className='flex items-center gap-2'><Phone size={16} /> {item.sellerMobile}</p>
                <p className='flex items-center gap-2'><Mail size={16} /> {item.sellerEmail}</p>
              </div>}
            />
            <div className='absolute bottom-16 right-3'>
              <Dropdown
                menu={{
                  items: [
                    {
                      key: "1",
                      label: <Space><AddSeller editData={item} add={false} /></Space>,
                    },
                    {
                      key: "2",
                      label: <Space onClick={() => handleDelete(item._id)}><Trash size={16} /> Delete</Space>,
                    },
                  ],
                }}
                placement="topRight"
                trigger={["click"]}
              >
                <Button
                  shape='round'
                  size='medium'
                  icon={<EllipsisVertical size={16} />}
                />
              </Dropdown>
            </div>
          </Card>))}
        </div>
      </div>
    </section >
  )
}


export default Sellers