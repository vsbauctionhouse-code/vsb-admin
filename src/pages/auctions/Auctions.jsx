import React, { useEffect, useState } from 'react';
import { Button, Card, Dropdown, Flex, Image, Input, Menu, Select, Space, Switch, Table, Tag } from 'antd';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, EllipsisVertical, Eye, Plus, Search, Trash } from 'lucide-react';
import DefaultImage from "../../assets/png/defaut-image.webp"
import Tables from '../../components/ui/tables/Tables';
import { useNavigate } from 'react-router';
import { getAuctions, permanentDeleteAuction, setPagination, setSearchParams, setStatusFilters, toggleAuctionStatus } from '../../feature/auction/AuctionSlice';
import { auctionStatus, getAuctionStatus, getAuctionStatusColor } from '../../constant/Constant';
import { useSocket } from '../../utils/socket/useSocket';
import ConfirmModal from '../../components/common/ConfirmModal';


const Auctions = () => {
  const navigate = useNavigate()
  const [loadingId, setLoadingId] = useState(null);
  const [value, setValue] = useState("")
  const dispatch = useDispatch()
  const { auctionList, isLoading, current, limit, totalPage, searchData, status } = useSelector((state) => state.auctions);

  useEffect(() => {
    dispatch(getAuctions({ limit, current, searchData, status }));
  }, [current, searchData, status])


  const handleStatus = async (id) => {
    setLoadingId(id);
    const resultAction = await dispatch(toggleAuctionStatus(id));
    if (toggleAuctionStatus.fulfilled.match(resultAction)) {
      await dispatch(getAuctions({ current, limit, searchData }));
      setLoadingId(null)
    } else {
      console.error("delete");
    }
  };


  const handleDelete = async (id) => {
    const resultAction = await dispatch(permanentDeleteAuction(id));
    if (permanentDeleteAuction.fulfilled.match(resultAction)) {
      await dispatch(getAuctions({ current, limit, searchData }));

    } else {
      console.error("delete feature ");
    }
  };

  const handleDeleteConfirm = (id) => {
    ConfirmModal({
      title: "Delete parmanent aution",
      content: "Are you sure you want to delete this auction?",
      onConfirm: () => handleDelete(id),
    });
  };


  const columns = [
    {
      title: "Image",
      dataIndex: "auctionImage",
      key: "auctionImage",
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
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text) =>
        text?.length > 20 ? `${text.substring(0, 20)}...` : text,
    },
    {
      title: 'Start Date',
      dataIndex: 'startDate',
      key: 'startDate',
      ellipsis: true,
      render: (_, { startDate }) => {
        return (
          <p>{startDate}</p>
        )
      }
    },
    {
      title: 'End Date',
      dataIndex: 'endDate',
      key: 'endDate',
      ellipsis: true,
      render: (_, { endDate }) => {
        return (
          <p>{endDate}</p>
        )
      }

    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      ellipsis: true,
      render: (_, { status }) => <Tag className='text-xl font-medium' color={getAuctionStatusColor(status)}>{status}</Tag>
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
      // fixed: "right",
      key: 'action',
      render: (_, { _id, status }) => (
        <Dropdown
          menu={{
            items: [
              {
                key: "1",
                label: <Space ><Edit size={16} /><p>Edit</p></Space>,
                disabled: status !== auctionStatus.Upcoming,
              },
              {
                key: "2",
                label: <Space onClick={() => dispatch(navigate(`/auction-details/${_id}`))}><Eye size={16} /><p>View</p></Space>,

              },
              {
                key: "3",
                label: <Space onClick={() => handleDeleteConfirm(_id)} ><Trash size={16} /><p>Delete</p></Space>,
              },
            ],
            onClick: ({ key }) => {
              if (key === "1") {
                dispatch(navigate(`/add-auction?add=${false}&id=${_id}`));
              }
            },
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



  const handlePagination = (page) => {
    dispatch(setPagination(page))
  };

  const handleChangeStatus = (value) => {
    dispatch(setStatusFilters(value))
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
    columns, tableData: auctionList, current, handlePagination, totalPage, isLoading
  }

  return (
    <section>
      <PageBreadcrumb pageTitle="Auction List" />
      <div className='flex justify-end mb-4'>
        <Space>
          <Select allowClear onChange={handleChangeStatus} className='w-60' placeholder="Select Status">
            {getAuctionStatus?.map((item) => (
              <Select.Option key={item.value} value={item.value}>
                {item.label}
              </Select.Option>
            ))}
          </Select>
          <Input allowClear onChange={handleSearch} suffix={<Search size={16} color='gray' />} placeholder='Search' />
          <Button icon={<Plus size={20} />} type="primary" onClick={() => dispatch(navigate(`/add-auction?add=${true}`))}>Add </Button>
        </Space>
      </div>
      <div className="page_content">
        <Tables  {...props} />
      </div>
    </section >
  )
}


export default Auctions