import React from 'react';
import Header from './Header';
import LeftSidebar from './LeftSidebar';
import FeedContent from './FeedContent';
import RightSidebar from './RightSidebar';

export default function Feed() {
  return (
    <section className="_layout_main_wrapper">
      <div className="_main_layout">
        <Header />
        <div className="container _custom_container">
          <div className="_layout_inner_wrap">
            <div className="row">
              <LeftSidebar />
              <FeedContent />
              <RightSidebar />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
