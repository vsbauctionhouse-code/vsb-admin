import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect } from 'react'
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { Button, Card } from 'antd';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router';
import { getAbouts } from '../../feature/cms/AboutSlice';
import EmptyPage from '../../components/common/EmptyPage';
import parse from 'html-react-parser';
import { Loader } from '../../utils/Loader';


function Abouts() {
  const capitalize = (str) => str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();
  const { aboutList, isLoading } = useSelector((state) => state.abouts)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { title, modifiedDate, description } = aboutList || {}

  useEffect(() => {
    dispatch(getAbouts())
  }, []);

  console.log("aboutList", aboutList)
  return (
    <section>
      <PageBreadcrumb pageTitle="About us" />
        {aboutList ? <div className='flex justify-end'>
          <Button type="primary" className="mb-4" icon={<Plus />} onClick={() => navigate(`/add-about?add=${false}`)}>Edit Aboutus</Button>
        </div> : null}
      <Card  className="flex justify-center min-h-20 bg-gray-100 ">
        {isLoading ? <Loader /> : !aboutList ?
          <div className="max-w-200 bg-white p-8 mt-6 rounded-md shadow-sm text-center py-24">
            <EmptyPage />
            <div className='text-center'>
              <Button type="primary" className="mb-4" icon={<Plus />} onClick={() => navigate(`/add-about?add=${true}`)}>Add Aboutus</Button>
            </div>
          </div> :
          <div>

            <div className=" bg-gradient-to-r from-[#040404] via-gray-800 to-gray-600 text-white rounded-md mt-4 overflow-hidden">
              {/* Top Header */}
              <div className="py-10 text-center">
                <h1 className="text-2xl font-semibold">{capitalize(title) || "About Us"}</h1>
                
              </div>

              {/* Update Bar */}
              <div className="bg-indigo-400/40 flex justify-between items-center px-6 py-3 text-sm">
                <p>Our About us has been updated</p>
                <p>{new Date(modifiedDate)?.toLocaleDateString() || "N/A"}</p>
              </div>
            </div>

            {/* Content Section */}
            <div className="bg-white p-8 mt-6 rounded-md shadow-sm">
                {parse(description || "")}
            </div>
          </div>}
      </Card>
    </section>
  );

}
export default Abouts