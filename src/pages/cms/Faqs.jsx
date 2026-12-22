import { useDispatch } from 'react-redux';
import { useEffect, useState } from "react";
import { Pencil, Trash2, ChevronDown, Trash, Edit } from "lucide-react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import AddFaq from "./AddFaq";
import { useSelector } from "react-redux";
import { getFaqs, removeFaq } from '../../feature/cms/FaqSlice';
import EmptyPage from '../../components/common/EmptyPage';
import { Loader } from '../../utils/Loader';



export default function Faqs() {
  const [activeId, setActiveId] = useState(null);
  const { faqList, isLoading } = useSelector((state) => state.faqs)
  const dispatch = useDispatch()

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  useEffect(() => {
    dispatch(getFaqs())
  }, [])
  console.log("faqList", faqList)

  const handleDelete = async (id) => {
    
    const resultAction = await dispatch(removeFaq(id));
    if (removeFaq.fulfilled.match(resultAction)) {
      await dispatch(getFaqs());
    } else {
      console.error("delete");
    }
  };


  


  return (
    <section>
      <PageBreadcrumb pageTitle="FAQ's" />
      <div className='flex justify-end'>
        <AddFaq add={true} />
      </div>
      <div className="max-w-full mt-4 space-y-2">
        {isLoading ? <Loader /> : faqList.length === 0 ? <EmptyPage /> : faqList.map((item) => (
          <div
            key={item.id}
            className="border border-gray-200 rounded-lg shadow-sm bg-white"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between p-4 cursor-pointer"
              onClick={() => toggleAccordion(item._id)}
            >
              <h3 className="font-medium text-gray-800">
                {item.question}
              </h3>

              <div className="flex items-center gap-3">
                {/* Edit */}
                <AddFaq add={false} editData={item}
                />

                <Trash
                  size={16}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(item._id);
                  }}
                />
                <ChevronDown
                  size={20}
                  className={`transition-transform duration-300 ${activeId === item.id ? "rotate-180" : ""
                    }`}
                />
              </div>
            </div>

            {/* Content */}
            {activeId === item._id && (
              <div className="px-4 pb-4 text-gray-600 border-t border-gray-100">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}