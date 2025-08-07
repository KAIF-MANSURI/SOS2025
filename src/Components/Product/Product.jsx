import React, { useState, useEffect, useContext } from "react";
import { Table } from "react-bootstrap";
import { GlobalContext } from "../../../GlobalContext";
import "./Product.css";
import Pagination from "react-bootstrap/Pagination";
import Profile from "../../assets/images/profile.png";
import Cutegirl from "../../assets/images/Cutegirl.png";
import { Backdrop, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import DeletePopup from "../../Modals/DeletePopup/DeletePopup";
import { RxSlash } from "react-icons/rx";
import axios from "../Common/Api/index";
import { idID } from "@mui/material/locale";
import view from "../../assets/images/View.svg";
import dustbin from "../../assets/images/delete.svg";
import edit from "../../assets/images/edit.svg";

const Product = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const token = JSON.parse(localStorage.getItem("login"));
  const [searchInput, setSearchInput] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [page, setPage] = useState([]);
  const [getuser, setUserdata] = useState([]);
  const [loading, setloading] = useState(false);

  const GetUserdata = async (id) => {
    console.log(id);
    setloading(true);
    try {
      const res = await axios.post(
        "product-list",
        {
          Page: id,
        },
        {
          headers: {
            Authorization: `Bearer ${token.data.data.Token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setloading(false);
      setUserdata(res.data.data);
      setPage(res.data.pagination);
      console.log(res);
    } catch (error) {
      setloading(false);
      console.log(error);
    }
  };
  useEffect(() => {
    GetUserdata(currentPage);
  }, [currentPage]);

  const handledetail = async (item) => {
    navigate("/Product/UpdateProduct", {
      state: {
        item,
      },
    });
  };

  function prePage() {
    if (currentPage !== 1) {
      setCurrentPage(currentPage - 1);
    }
  }
  function nextPage() {
    if (currentPage < page.total_pages) {
      setCurrentPage(currentPage + 1);
    }
  }
  const handleFirstPage = () => {
    setCurrentPage(1);
  };

  const handleLastPage = () => {
    setCurrentPage(page.total_pages);
  };
  return (
    <>
      <DeletePopup show={show} onHide={() => setShow(false)} />
      <div className="table_main_Divv">
        <div className="width-of-hr-tag">
          <div
            className="Category-product"
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}>
            <div className="three-ones">
              <div className="Employee_search_divv">
                <span className="Order-history-span">PRODUCT</span>
                <hr className="hr-tag-dashboardes" />
                <div className="diffrent-css-icons">
                  <a href="/Admin/DashBoard">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      style={{ color: "white" }}>
                      <path
                        fill="#cf0814"
                        d="M5 22h14a2 2 0 0 0 2-2v-9a1 1 0 0 0-.29-.71l-8-8a1 1 0 0 0-1.41 0l-8 8A1 1 0 0 0 3 11v9a2 2 0 0 0 2 2zm5-2v-5h4v5zm-5-8.59l7-7l7 7V20h-3v-5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v5H5z"
                      />
                    </svg>
                  </a>
                  <RxSlash color="white" size={20} />
                  <a className="Bread_crumb_textt" href="">
                    PRODUCT
                  </a>
                </div>
              </div>

              <div className="Span_and_Serch_main_divv">
                <div className="svg-p-div-search">
                  <div>
                    <svg
                      className="svg-margin"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_20_1236)">
                        <path
                          d="M18.031 16.617L22.314 20.899L20.899 22.314L16.617 18.031C15.0237 19.3082 13.042 20.0029 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20.0029 13.042 19.3082 15.0237 18.031 16.617ZM16.025 15.875C17.2941 14.5699 18.0029 12.8204 18 11C18 7.132 14.867 4 11 4C7.132 4 4 7.132 4 11C4 14.867 7.132 18 11 18C12.8204 18.0029 14.5699 17.2941 15.875 16.025L16.025 15.875Z"
                          fill="white"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_20_1236">
                          <rect width="24" height="24" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <input
                    className="i-t-a-search"
                    type="search"
                    id="gsearch"
                    name="gsearch"
                    // value={searchInput}
                    // onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search"
                  />
                </div>
                <div className="Job_details_main_req">
                  <div className="Name_employee_main">
                    <button
                      className="Add_btnn_main"
                      onClick={() => navigate("/Product/AddProduct")}>
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="Table_mainnn mt-3">
          <div className="card" id="add-width-user-news">
            <div className="Table_sec_divv mt-3">
              {" "}
              <Table responsive="xl">
                <thead>
                  <tr className="rounded-tr">
                    <th>NO</th>
                    <th>TITLE</th>
                    <th>IMAGE</th>
                    <th>BRAND NAME</th>
                    <th>CUSTOMER PRICE</th>
                    <th>CATEGORY NAME</th>
                    <th>SOLD</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {getuser.map((item, index) => {
                    return (
                      <tr className="darked">
                        <td>
                          <td
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "center",
                              marginTop: "1rem",
                            }}>
                            {index + 1}
                          </td>
                        </td>
                        <td>
                          <td
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "center",
                              marginTop: "1rem",
                            }}>
                            {item.Title}
                          </td>
                        </td>
                        <td>
                          <td>
                            <div className="Number_divv_sec_divv">
                              <img
                                className="table_imgg_profile"
                                src={item.Images}
                                alt=""
                              />
                            </div>
                          </td>
                        </td>
                        <td>
                          <td
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "center",
                              marginTop: "1rem",
                            }}>
                            {item.BrandName}
                          </td>
                        </td>
                        <td>
                          <td
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "center",
                              marginTop: "1rem",
                            }}>
                            {" "}
                            <td>{item.CustomerPrice}</td>
                          </td>
                        </td>
                        <td>
                          <td
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "center",
                              marginTop: "1rem",
                            }}>
                            {" "}
                            <td>{item.CategoryName}</td>
                          </td>
                        </td>
                        <td>
                          <td
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "center",
                              marginTop: "1rem",
                            }}>
                            {item.IsSold === "TRUE" ? (
                              <td>
                                <button
                                  className="Online_button"
                                  onClick={() => handledetail(item)}>
                                  {/* <img src={view} alt="" /> */}
                                  <span>TRUE</span>
                                </button>
                              </td>
                            ) : (
                              <td>
                                <button
                                  className="Offline_button"
                                  onClick={() => handledetail(item)}>
                                  {/* <img src={view} alt="" /> */}
                                  <span>FALSE</span>
                                </button>
                              </td>
                            )}
                          </td>
                        </td>
                        <td>
                          <td
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "center",
                              marginTop: "1rem",
                            }}>
                            <div className="d-flex gap-2 w-100">
                              <button
                                className="View_button"
                                // onClick={() => handledetail(item)}
                              >
                                <img
                                  className="All_icon_btnn"
                                  src={view}
                                  alt=""
                                />
                                {/* <span>VIEW</span> */}
                              </button>
                              <button
                                className="Delete_button"
                                // onClick={() => handledetail(item)}
                              >
                                {/* <span>DELETE</span> */}
                                <img
                                  className="Del_btn_icons"
                                  src={dustbin}
                                  alt=""
                                />
                              </button>
                              <button
                                className="Edit_button"
                                onClick={() => handledetail(item)}>
                                {/* <span>EDIT</span> */}
                                <img
                                  className="Edit_btn_icons"
                                  src={edit}
                                  alt=""
                                />
                              </button>
                            </div>
                          </td>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
          </div>
        </div>
        <nav className="Paingination_main_divv mt-4">
          <ul className="pagination">
            <li className="page-item">
              <button className="page-link" onClick={handleFirstPage}>
                First
              </button>
            </li>
            <li className="page-item">
              <a href="#" className="page-link" onClick={prePage}>
                Prev
              </a>
            </li>
            <li>
              <a className="page-link">{currentPage}</a>
            </li>
            <li className="page-item">
              <a href="#" className="page-link" onClick={nextPage}>
                Next
              </a>
            </li>
            <li className="page-item">
              <button className="page-link" onClick={handleLastPage}>
                Last
              </button>
            </li>
          </ul>
        </nav>
      </div>
      {!loading && <div></div>}
      {loading && (
        <div>
          <Backdrop
            sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
            open={true}
            // onClick={handleClose}
          >
            {/* <CircularProgress color="inherit" /> */}
            <span class="loader"></span>
          </Backdrop>
        </div>
      )}
    </>
  );
};

export default Product;
