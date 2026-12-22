import { Pagination, Spin, Table } from 'antd'
import { Loader } from '../../../utils/Loader'

function Tables(props) {
    console.log("props", props)
    const { columns, tableData, current, handlePagination, totalPage, isLoading, isDash } = props
    console.log("props", props)

    return (
        <section>
            {isLoading ? <Loader /> :
                <Table
                    title={() => isDash ? <p className='font-bold text-lg'>Live Auction </p> : ""}
                    columns={columns}
                    dataSource={tableData}
                    scroll={{ x: true }}
                    pagination={false}

                    rowKey={(record) => record._id}
                    footer={() => (
                        <div className="flex justify-end">
                            <Pagination
                                showSizeChanger={false}
                                size='medium'
                                current={current}
                                onChange={handlePagination}
                                total={totalPage ? totalPage * 10 : 0}
                            />
                        </div>
                    )}
                />
            }
        </section>

    )
}

export default Tables