import React, { useState } from "react";
import "./ViewPostDetail.css";
const ViewPostDetail = () => {
  const [Post, setPost] = useState(true);
  return (
    <div className="table_main_Divv">
      <div className="Upcoming-Delivered-div">
        <div className="sating-div-Upcoming" onClick={() => setMyOrders(true)}>
          <span
            className="Delivered-main-sapn-screen"
            style={{
              color: Post ? "#FD3E6C" : "#000",
            }}>
            Upcoming
          </span>
          <div
            className="Upcoming-ke-active-line"
            style={{
              color: Post ? "#FD3E6C" : "#D9D9D9",
            }}></div>
        </div>
        <div className="sating-div-Upcoming" onClick={() => setPost(false)}>
          <span
            className="Upcoming-main-sapn-screen"
            style={{
              color: Post ? "#000" : "#FD3E6C",
            }}>
            Delivered
          </span>
          <div
            className="Delivered-ke-active-line"
            style={{
              color: Post ? "#D9D9D9" : "#FD3E6C",
            }}></div>
        </div>
      </div>{" "}
    </div>
  );
};

export default ViewPostDetail;
