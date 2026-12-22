import { useNavigate } from 'react-router';
import React, { useEffect } from 'react'
import PageBreadcrumb from '../../components/common/PageBreadCrumb';
import { Button, Card } from 'antd';
import { Plus } from 'lucide-react';
import { getTerms } from '../../feature/cms/TermSlice';
import { useDispatch, useSelector } from 'react-redux';
import EmptyPage from '../../components/common/EmptyPage';
import parse from 'html-react-parser';
import { Loader } from '../../utils/Loader';

function Terms() {
  const capitalize = (str) => str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();
  const { termList, isLoading } = useSelector((state) => state.terms)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { title, modifiedDate, description } = termList || {}

  useEffect(() => {
    dispatch(getTerms())
  }, []);
  
  return (
    <section>
      <PageBreadcrumb pageTitle="Terms & Conditions" />
      {termList ? <div className='flex justify-end'>
        <Button type="primary" className="mb-4" icon={<Plus />} onClick={() => navigate(`/add-term?add=${false}`)}>Edit Terms</Button>
      </div> : null}
      <Card className="flex justify-center min-h-20 bg-gray-100 ">
        {isLoading ? <Loader /> : !termList ?
          <div className="w-full bg-white p-8 mt-6 rounded-md shadow-sm text-center py-24">
            <EmptyPage />
            <div className='text-center'>
              <Button type="primary" className="mb-4" icon={<Plus />} onClick={() => navigate(`/add-term?add=${true}`)}>Add Terms</Button>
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

export default Terms