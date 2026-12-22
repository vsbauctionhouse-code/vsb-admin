import React, { useEffect, useState } from 'react';
import { Button, Card, Dropdown, Flex, Image, Input, Menu, Select, Space, Switch, Table, Tag } from 'antd';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { useDispatch, useSelector } from 'react-redux';
import { getCategory } from '../../feature/category/CategorySlice';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import DefaultImage from "../../assets/png/defaut-image.webp"
import Tables from '../../components/ui/tables/Tables';
import { deleteProduct, getProduct, setCategoryFilters, setPagination, setSearchParams, toggleProductStatus } from '../../feature/product/ProductSlice';
import { useNavigate } from 'react-router';
import ConfirmModal from '../../components/common/ConfirmModal';


const Products = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [loadingId, setLoadingId] = useState(null);
  const [value, setValue] = useState("");
  const { productList, isLoading, limit, totalPage, current, searchData, categoryId } = useSelector((state) => state.products);
  const { categoryList } = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(getProduct({ limit, current, searchData, categoryId }));
  }, [current, searchData, categoryId])


  useEffect(() => {
    dispatch(getCategory({}));
  }, [])


  const columns = [
    {
      title: "Image",
      dataIndex: "productPhotos",
      key: "productPhotos",
      render: (photos) => (
        <Image.PreviewGroup items={photos}>
          {photos?.length != 0 &&
            <Image
              width={40}
              height={40}
              src={photos[0] || DefaultImage}
              className='object-cover rounded-lg'
            />
          }
        </Image.PreviewGroup>
      ),
    },
    {
      title: 'Product Name',
      dataIndex: 'productName',
      key: 'productName',
      ellipsis: true,
      render: (text) =>
        text?.length > 20 ? `${text.substring(0, 20)}...` : text,
    },
    {
      title: 'Category Name',
      dataIndex: 'categoryName',
      key: 'categoryName',
      ellipsis: true,
    },
    {
      title: 'Reserve Price',
      dataIndex: 'reservePrice',
      key: 'reservePrice',
      ellipsis: true,

    },
    {
      title: 'Next Bid',
      dataIndex: 'stepBid',
      key: 'stepBid',
      ellipsis: true,

    },
    {
      title: 'Sell Price',
      dataIndex: 'sellPrice',
      key: 'sellPrice',
      ellipsis: true,

    },
    {
      title: 'Estimate Price',
      dataIndex: 'estimatePrice',
      key: 'estimatePrice',
      ellipsis: true,

    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      ellipsis: true,
      render: (_, { isActive, _id }) => <Switch
        loading={loadingId === _id}
        checkedChildren="Active"
        unCheckedChildren="Inactive"
        checked={isActive}
        onChange={() => handleStatus(_id)}
      />
    },

    {
      title: 'Action',
      ellipsis: true,
      key: 'action',
      render: (_, { _id }) => (
        <Dropdown
          menu={{
            items: [
              {
                key: "1",
                label: <Space onClick={() => dispatch(navigate(`/add-product?add=${false}&id=${_id}`))}><Edit size={16} /><p>Edit</p></Space>,
              },
              {
                key: "2",
                label: <Space onClick={() => handleDeleteConfirm(_id)}><Trash size={16} /> Delete</Space>,
              },
              {
                key: "3",
                label: <Space onClick={() => navigate(`/product-details/${_id}`)}><Eye size={16} /> View</Space>,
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
      ),
    },
  ];

  const handleStatus = async (id) => {
    setLoadingId(id);
    const resultAction = await dispatch(toggleProductStatus(id));
    if (toggleProductStatus.fulfilled.match(resultAction)) {
      await dispatch(getProduct({ current, limit, searchData }));
      setLoadingId(null)
    } else {
      console.error("delete");
    }
  };


  const handlePagination = (page) => {
    dispatch(setPagination(page))
  };

  const handleCategory = (value) => {
    dispatch(setCategoryFilters(value))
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

  const props = {
    columns, tableData: productList, current, handlePagination, totalPage, isLoading
  }

  const handleDeleteConfirm = (id) => {
    ConfirmModal({
      title: "Delete this product",
      content: "Are you sure you want to delete this product?",
      onConfirm: () => handleDelete(id),
    });
  };

  const handleDelete = async (id) => {
    const resultAction = await dispatch(deleteProduct(id));
    if (deleteProduct.fulfilled.match(resultAction)) {
      dispatch(getProduct({ current, limit, searchData }));
    } else {
      console.error("delete");
    }
  };

  return (
    <section>
      <PageBreadcrumb pageTitle="Product List" />
      <div className='flex justify-end mb-4'>
        <Space>
          <Select allowClear onChange={handleCategory} className='w-60' placeholder="Select Category">
            {categoryList?.map((item) => (
              <Select.Option key={item._id} value={item._id}>
                {item.categoryName}
              </Select.Option>
            ))}
          </Select>
          <Input allowClear onChange={handleSearch} suffix={<Search size={16} color='gray' />} placeholder='Search' />
          <Button icon={<Plus size={20} />} type="primary" onClick={() => dispatch(navigate(`/add-product?add=${true}`))}>Add </Button>
        </Space>
      </div>
      <div className="page_content">
        <Tables  {...props} />
      </div>
    </section >
  )
}


export default Products