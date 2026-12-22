import React, { useEffect, useState } from 'react';
import { Button, Card, Dropdown, Flex, Image, Input, Menu, Space, Spin, Table, Tag } from 'antd';
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { useDispatch, useSelector } from 'react-redux';
import DefaultImage from "../../assets/png/defaut-image.webp"
import { Edit, EllipsisVertical, Search, Trash } from 'lucide-react';
import AddCategory from './AddSubCategory';
import { useParams } from 'react-router';
import { Loader } from '../../utils/Loader';
import EmptyPage from '../../components/common/EmptyPage';
import { deleteSubCategory, getSubCategory, setSearchParams } from '../../feature/category/SubCategorySlice';
import ConfirmModal from '../../components/common/ConfirmModal';


const SubCategory = () => {
  const { id } = useParams()
  const capitalize = (str) => str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();
  const dispatch = useDispatch()
  const { subCategoryList, isLoading, searchData } = useSelector((state) => state.subCategories);
  const [value, setValue] = useState(null);

  useEffect(() => {
    dispatch(getSubCategory({ id, searchData }));
  }, [searchData])

  const handleDelete = async (ids) => {
    const resultAction = await dispatch(deleteSubCategory(ids));
    if (deleteSubCategory.fulfilled.match(resultAction)) {
      await dispatch(getSubCategory({ id }));
    } else {
      console.error("delete sub category ");
    }
  };

  const handleDeleteConfirm = (id) => {
    ConfirmModal({
      title: "Delete this sub category",
      content: "Are you sure you want to delete this sub category?",
      onConfirm: () => handleDelete(id),
    });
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
      <PageBreadcrumb pageTitle="Sub Category List" />
      <div className='flex justify-end mb-4'>
        <Space>
          <Input allowClear onChange={handleSearch} suffix={<Search size={16} color='gray' />} placeholder='Search' />
          <AddCategory add={true} />
        </Space>
      </div>
      <div className="page_content">
        <div className={subCategoryList?.length != 0 && !isLoading && `grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4`}>
          {subCategoryList?.length === 0 ? <EmptyPage /> : isLoading ? <Loader /> : subCategoryList.map((item, index) => (
            <Card key={item._id} className='relative' bodyStyle={{ padding: 0 }} loading={isLoading} hoverable>
              <div className="text-center aspect-[2/2] w-full ">
                <img

                  src={item.subCategoryLogo}
                  className="w-full h-full object-cover rounded"
                  onError={(e) => (e.currentTarget.src = DefaultImage)}
                  alt="Category Logo"
                />
                <p className="text-md font-medium mt-2 py-2">
                  {capitalize(item.subCategoryName)}
                </p>
              </div>
              <div className="absolute top-3 right-3">
                <Dropdown
                  menu={{
                    items: [
                      {
                        key: "1",
                        label: <Space><AddCategory editData={item} add={false} /></Space>,
                      },
                      {
                        key: "2",
                        label: <Space onClick={() => handleDeleteConfirm(item._id)}><Trash size={16} /> Delete</Space>,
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
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SubCategory