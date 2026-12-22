import React, { useState } from 'react';
import { Button, Drawer, Space, Tooltip } from 'antd';
import { EditIcon, Plus } from 'lucide-react';

const Drawers = (props) => {
    const { title, action, content, sizes, open, setOpen, btnType,icons } = props

    const showDrawer = (e) => {
        setOpen(true);
         e.stopPropagation();
    };
    const onClose = () => {
        setOpen(false);
    };


    return (
        <div className='add_modal'>

            {btnType === "link" ? <Space onClick={showDrawer}><EditIcon size={16} /> {icons ? null :"Edit"}</Space> :
                <Button icon={<Plus />} type="primary" onClick={showDrawer}>
                    {action}
                </Button>}
            <Drawer
                width={sizes}
                title={title}
                closable={{ 'aria-label': 'Close Button' }}
                onClose={onClose}
                open={open}
            >
                {content}
            </Drawer>
        </div>
    );
};

export default Drawers