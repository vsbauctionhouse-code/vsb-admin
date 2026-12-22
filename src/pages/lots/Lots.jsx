import React, { useEffect, useState } from 'react';
import { Button, Card, Dropdown, Flex, Image, Input, Menu, Space, Switch, Table, Tag } from 'antd';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { useDispatch, useSelector } from 'react-redux';
import { deleteCategory, getCategory } from '../../feature/category/CategorySlice';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import DefaultImage from "../../assets/png/defaut-image.webp"
import Tables from '../../components/ui/tables/Tables';

import { useNavigate } from 'react-router';
import { deletePermanentLot, getLots, setPagination, setSearchParams, updateLotStatus } from '../../feature/lots/LotSlice';
import ConfirmModal from '../../components/common/ConfirmModal';


const Lots = () => {
  const navigate = useNavigate()
  const [loadingId, setLoadingId] = useState(null);
const [value,setValue]=useState(null)
  const dispatch = useDispatch()
  const { lotList, isLoading, current, limit, totalPage, searchData } = useSelector((state) => state.lots);

  useEffect(() => {
    dispatch(getLots({ limit, current, searchData }));
  }, [current, searchData])


  

  const columns = [
    {
      title: "Image",
      dataIndex: "lotImage",
      key: "lotImage",
      render: (photos) => (
        <Image
          width={40}
          height={40}
          src={photos || DefaultImage}
          className='object-cover rounded-lg'
        />
      ),
    },
    {
      title: 'Lot Name',
      dataIndex: 'lotName',
      key: 'lotName',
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
      title: 'Estimate Price',
      dataIndex: 'estimatePrice',
      key: 'estimatePrice',
      ellipsis: true,

    },

    {
      title: 'Added Products',
      dataIndex: 'totalProducts',
      key: 'totalProducts',
      ellipsis: true,

    },


    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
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
      fixed: "right",
      key: 'action',
      render: (_, { _id }) => (
        <Dropdown
          menu={{
            items: [
              {
                key: "1",
                label: <Space onClick={() => dispatch(navigate(`/add-lot?add=${false}&id=${_id}`))}><Edit size={16} /><p>Edit</p></Space>,
              },
              {
                key: "2",
                label: <Space onClick={() => dispatch(navigate(`/lot-details/${_id}`))}><Eye size={16} /><p>View</p></Space>,

              },
              {
                key: "3",
                label: <Space onClick={()=>handleDeleteConfirm(_id)}><Trash size={16} /><p>Delete</p></Space>,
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
    const resultAction = await dispatch(updateLotStatus(id));
    if (updateLotStatus.fulfilled.match(resultAction)) {
      await dispatch(getLots({ current, limit, searchData }));
      setLoadingId(null)
    } else {
      console.error("delete");
    }
  };



  const handlePagination = (page) => {
    dispatch(setPagination(page))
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
    columns, tableData: lotList, current, handlePagination, totalPage, isLoading
  }

 const handleDelete = async (id) => {
    setLoadingId(id);
    const resultAction = await dispatch(deletePermanentLot(id));
    if (deletePermanentLot.fulfilled.match(resultAction)) {
      await dispatch(getLots({ current, limit, searchData }));
      setLoadingId(null)
    } else {
      console.error("delete");
    }
  };

   const handleDeleteConfirm = (id) => {
    ConfirmModal({
      title: "Delete parmanent lot",
      content: "Are you sure you want to delete this lot?",
      onConfirm: () => handleDelete(id),
    });
  };


  return (
    <section>
      <PageBreadcrumb pageTitle="Lot List" />
      <div className='flex justify-end mb-4'>
        <Space>
          <Input allowClear onChange={handleSearch}  suffix={<Search size={16} color='gray' />} placeholder='Search' />
          <Button icon={<Plus size={20} />} type="primary" onClick={() => dispatch(navigate(`/add-lot?add=${true}`))}>Add </Button>
        </Space>
      </div>
      <div className="page_content">
        <Tables  {...props} />
      </div>
    </section >
  )
}


export default Lots