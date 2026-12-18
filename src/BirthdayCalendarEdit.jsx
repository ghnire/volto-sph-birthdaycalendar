import React from 'react';
import SidebarPortal from '@plone/volto/components/manage/Sidebar/SidebarPortal';
import BlockDataForm from '@plone/volto/components/manage/Form/BlockDataForm';

import BirthdayCalendarSchema from './BirthdayCalendarSchema';
import BirthdayCalendarView from './BirthdayCalendarView';

const BirthdayCalendarEdit = (props) => {
  const { data, block, onChangeBlock, selected } = props;

  return (
    <>
      <BirthdayCalendarView {...props} />

      <SidebarPortal selected={selected}>
        <BlockDataForm
          schema={BirthdayCalendarSchema({ data })}
          title="Birthday Calendar"
          formData={data}
          block={block}
          onChangeField={(id, value) => {
            onChangeBlock(block, {
              ...data,
              [id]: value,
            });
          }}
          onChangeBlock={onChangeBlock}
        />
      </SidebarPortal>
    </>
  );
};

export default BirthdayCalendarEdit;
