import React, { useState, useEffect } from "react";
import "./AddProduct.css";
import axios from "../Common/Api/index";
import { Backdrop, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import { useNavigate, useLocation } from "react-router-dom";
import Profile from "../../assets/images/profile.png";
import { RxSlash } from "react-icons/rx";
import camera from "../../assets/images/camera.png";
// import { ProductSchemas } from "../../Schemas";

const initialValues = {
  Title: "",
  Description: "",
  Customer: "",
  Business: "",
  CustSalesPrice: "",
  BussSalesPrice: "",
  Stock: "",
};

const AddProduct = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [getuser, setUserdata] = useState([]);
  const [brand, setBrand] = useState([]);
  const [loading, setloading] = useState(false);
  const token = JSON.parse(localStorage.getItem("login"));
  const [image, setImage] = useState();
  const [imageCount, setImageCount] = useState(0);
  const [images, setImages] = useState([]);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [address, setAddress] = useState("");
  const [site, setSite] = useState("");
  const [data, setData] = useState("");
  const [isRadioSelected, setIsRadioSelected] = useState("FALSE");
  console.log(isRadioSelected);
  let route = useLocation();
  const getdata = route.state;
  // console.log(images);
  const BrandApi = async (id) => {
    setloading(true);
    try {
      const res = await axios.post(
        "get-brand-by-category",
        {
          CatId: id,
        },
        {
          headers: {
            Authorization: `Bearer ${token.data.data.Token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setloading(false);
      setBrand(res.data.Brand);
      console.log(res, "Brand");
    } catch (error) {
      setloading(false);
      console.log(error);
    }
  };

  // Fetch Categories
  const GetUserdata = async () => {
    setloading(true);
    try {
      const res = await axios.post(
        "get-category",
        {},
        {
          headers: {
            Authorization: `Bearer ${token.data.data.Token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setloading(false);
      setUserdata(res.data.data);
      console.log(res);
    } catch (error) {
      setloading(false);
      console.log(error);
    }
  };

  // Fetch Product Details
  const GetProduct = async () => {
    setloading(true);
    try {
      const res = await axios.post(
        "product-detail",
        {
          // ProductId: getdata.item.ProductId,
        },
        {
          headers: {
            Authorization: `Bearer ${token.data.data.Token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setloading(false);
    } catch (error) {
      setloading(false);
      console.log(error);
    }
  };

  useEffect(() => {
    GetUserdata();
  }, []);

  const handleRadioChange = () => {
    setIsRadioSelected(isRadioSelected === "TRUE" ? "FALSE" : "TRUE");
  };

  const ImgApi = async (files) => {
    // console.log(files);
    setloading(true);
    const formdata = new FormData();
    files.forEach((image) => {
      formdata.append("File[]", image);
    });
    try {
      let config = {
        url: "add-files",
        method: "post",
        data: formdata,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token.data.data.Token}`,
        },
      };
      const response = await axios(config);
      setloading(false);
      if (response.data.status === 0) {
        toast.error(response.data.message, {
          position: "top-right",
        });
      } else if (response.data.status === 1) {
        toast.success(response.data.message, {
          position: "top-right",
        });
      }
      console.log(response);
      setImage(response.data.data);
    } catch (error) {
      setloading(false);
      console.log(error);
    }
  };
  // Form Submission
  const onSubmit = async () => {
    setloading(true);
    console.log("object");
    try {
      const res = await axios.post(
        "create-product",
        {
          Title: values.Title,
          Category: site,
          Brand: data,
          Gallery: image,
          BusinessPrice: values.Business,
          CustomerPrice: values.Customer,
          Description: values.Description,
          CustSalePrice: values.CustSalesPrice,
          BusSalePrice: values.BussSalesPrice,
          Sales: isRadioSelected,
          Stock: values.Stock,
        },
        {
          headers: {
            Authorization: `Bearer ${token.data.data.Token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res.data.status === "failed") {
        toast.error(res.data.message, {
          position: "top-right",
        });
      } else if (res.data.status === "success") {
        toast.success(res.data.message, {
          position: "top-right",
        });
        navigate("/Product");
      }
      console.log(res, "success");
      setloading(false);
    } catch (error) {
      setloading(false);
      console.log(error);
    }
  };

  const handleImageChange = (event) => {
    const selectedImages = Array.from(event.target.files);

    if (imageCount + selectedImages.length <= 15) {
      setImages([...images, ...selectedImages]);
      ImgApi([...images, ...selectedImages]);
      setImageCount(imageCount + selectedImages.length);
    } else {
      alert(
        `You can only select a maximum of 15 images. You tried to select ${selectedImages.length} images.`
      );
    }
  };

  const handimgleDelete = (index) => {
    setImages(images.filter((image, i) => i !== index));
    setImageCount(imageCount - 1);
  };
  const handleBrandChange = (e) => {
    const isChecked = e.target.value;
    setSite(isChecked);
    BrandApi(isChecked);
    // console.log(isChecked);
  };
  const preventPasteNegative = (e) => {
    const clipboardData = e.clipboardData || window.clipboardData;
    const pastedData = parseFloat(clipboardData.getData("text"));

    if (pastedData < 0) {
      e.preventDefault();
    }
  };
  const preventMinus = (e) => {
    if (e.code === "Minus") {
      e.preventDefault();
    }
  };
  const {
    values,
    handleBlur,
    handleChange,
    touched,
    handleSubmit,
    errors,
    setFieldValue,
  } = useFormik({
    initialValues: initialValues,
    // validationSchema: ProductSchemas,
    onSubmit,
  });
  return (
    <>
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
                <span className="Order-history-span">ADD PRODUCT</span>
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
                  <a className="Bread_crumb_textt" href="/Product">
                    PRODUCT
                  </a>
                  <RxSlash color="white" size={20} />
                  <a className="Bread_crumb_textt" href="">
                    ADD PRODUCT
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="Table_mainnn mt-3">
          <div className="card" id="add-width-user-news">
            <div className="ADD_game_main_divv">
              <div className="ADD_game_sec_divv">
                <form onSubmit={handleSubmit} className="Game_second_div">
                  <div className="Middle_section_divv">
                    <div className="all-input-areya">
                      <div className="Email_span_divv_ppx  mt-3">
                        <span className="All_name_tags">Title</span>
                      </div>
                      <div className="text-boxx-fullname mt-2">
                        <input
                          className="i-t-a-host-itm"
                          type="text"
                          placeholder="Title"
                          name="Title"
                          value={values.Title}
                          onBlur={handleBlur}
                          onChange={handleChange}
                        />
                      </div>
                      {errors.Title && touched.Title ? (
                        <p className="mastu-to-eroor">{errors.Title} </p>
                      ) : null}
                      <div className="span-selact-rtag mt-3">
                        <span className="All_name_tags">Description</span>
                        <div className="text-span-div">
                          <textarea
                            type="text"
                            name="Description"
                            id="w3review"
                            rows="6"
                            className="Text_area_main_span mt-2"
                            cols="50"
                            placeholder="Description"
                            value={values.Description}
                            onBlur={handleBlur}
                            onChange={handleChange}
                          />
                        </div>
                        {errors.Description && touched.Description ? (
                          <p className="mastu-to-eroor">{errors.Description}</p>
                        ) : null}
                      </div>
                      <div className="mt-3 Email_span_divv_ppx">
                        <span className="All_name_tags">Category</span>
                      </div>
                      <div className="text-boxx-fullname mt-2">
                        <select
                          name="Category"
                          className="i-t-a-host-itm"
                          // onChange={(e) => setSite(e.target.value)}
                          onChange={handleBrandChange}>
                          <option>Select</option>
                          {getuser.map((item, index) => (
                            <option value={item.Id} key={index}>
                              {item.Name}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.Category && touched.Category ? (
                        <p className="mastu-to-eroor">{errors.Category} </p>
                      ) : null}
                      <div className="mt-3 Email_span_divv_ppx">
                        <span className="All_name_tags">Brand</span>
                      </div>
                      <div className="text-boxx-fullname mt-2">
                        <select
                          name="Brand"
                          className="i-t-a-host-itm"
                          onChange={(e) => setData(e.target.value)}>
                          <option>Select</option>
                          {brand?.map((item, index) => (
                            <option value={item.id} key={index}>
                              {item.brand_name}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.Brand && touched.Brand ? (
                        <p className="mastu-to-eroor">{errors.Brand} </p>
                      ) : null}
                    </div>
                    <div className="all-input-areya">
                      <div className="Email_span_divv_ppx mt-3">
                        <span className="All_name_tags">Customer Price</span>
                      </div>
                      <div className="text-boxx-fullname mt-2">
                        <input
                          className="i-t-a-host-itm"
                          type="number"
                          placeholder="Customer Price"
                          name="Customer"
                          value={values.Customer}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          min="0"
                          onPaste={preventPasteNegative}
                          onKeyPress={preventMinus}
                        />
                      </div>
                      {errors.Customer && touched.Customer ? (
                        <p className="mastu-to-eroor">{errors.Customer}</p>
                      ) : null}

                      <div className="Email_span_divv_ppx mt-3">
                        <span className="All_name_tags">Business Price</span>
                      </div>
                      <div className="text-boxx-fullname mt-2">
                        <input
                          className="i-t-a-host-itm"
                          type="number"
                          placeholder="Business Price"
                          name="Business"
                          value={values.Business}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          min="0"
                          onPaste={preventPasteNegative}
                          onKeyPress={preventMinus}
                        />
                      </div>
                      {errors.Business && touched.Business ? (
                        <p className="mastu-to-eroor">{errors.Business}</p>
                      ) : null}
                      <div className="Age_event_main_divv mt-3">
                        <div className="All_sapn_onee_radio">
                          <span className="All_name_tags">Sales</span>
                          <input
                            type="checkbox"
                            className="Radio_inputt"
                            checked={isRadioSelected === "TRUE"}
                            onChange={handleRadioChange}
                          />
                        </div>
                      </div>
                      {isRadioSelected === "TRUE" && (
                        <>
                          <div className="Email_span_divv_ppx mt-3">
                            <span className="All_name_tags">
                              Business Sales Price
                            </span>
                          </div>
                          <div className="text-boxx-fullname mt-2">
                            <input
                              className="i-t-a-host-itm"
                              type="number"
                              placeholder="Customer Sales Price"
                              name="BussSalesPrice"
                              value={values.BussSalesPrice}
                              onBlur={handleBlur}
                              onChange={handleChange}
                              min="0"
                              onPaste={preventPasteNegative}
                              onKeyPress={preventMinus}
                            />
                          </div>
                          {errors.BussSalesPrice && touched.BussSalesPrice ? (
                            <p className="mastu-to-eroor">
                              {errors.SalesPrice}
                            </p>
                          ) : null}
                          <div className="Email_span_divv_ppx mt-3">
                            <span className="All_name_tags">
                              Customer Sales Price
                            </span>
                          </div>
                          <div className="text-boxx-fullname mt-2">
                            <input
                              className="i-t-a-host-itm"
                              type="number"
                              placeholder="Customer Sales Price"
                              name="CustSalesPrice"
                              value={values.CustSalesPrice}
                              onBlur={handleBlur}
                              onChange={handleChange}
                              min="0"
                              onPaste={preventPasteNegative}
                              onKeyPress={preventMinus}
                            />
                          </div>
                          {errors.CustSalesPrice && touched.CustSalesPrice ? (
                            <p className="mastu-to-eroor">
                              {errors.CustSalesPrice}
                            </p>
                          ) : null}
                        </>
                      )}
                      <div className="Email_span_divv_ppx mt-3">
                        <span className="All_name_tags">Stock</span>
                      </div>
                      <div className="text-boxx-fullname mt-2">
                        <input
                          className="i-t-a-host-itm"
                          type="number"
                          placeholder="Sales Price"
                          name="Stock"
                          value={values.Stock}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          min="0"
                          onPaste={preventPasteNegative}
                          onKeyPress={preventMinus}
                        />
                      </div>
                      {errors.Stock && touched.Stock ? (
                        <p className="mastu-to-eroor">{errors.Stock}</p>
                      ) : null}
                    </div>
                  </div>
                  <div className="file-imges mt-3">
                    <span className="All_name_tags">Product Images</span>
                  </div>
                  <div className="Span_imgg_game_divv mt-3">
                    <div className="add-delet-option">
                      <label className="Ht-ml-for" htmlFor={"id"}>
                        {" "}
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M9 9V5H11V9H15V11H11V15H9V11H5V9H9ZM10 20C4.477 20 0 15.523 0 10C0 4.477 4.477 0 10 0C15.523 0 20 4.477 20 10C20 15.523 15.523 20 10 20ZM10 18C12.1217 18 14.1566 17.1571 15.6569 15.6569C17.1571 14.1566 18 12.1217 18 10C18 7.87827 17.1571 5.84344 15.6569 4.34315C14.1566 2.84285 12.1217 2 10 2C7.87827 2 5.84344 2.84285 4.34315 4.34315C2.84285 5.84344 2 7.87827 2 10C2 12.1217 2.84285 14.1566 4.34315 15.6569C5.84344 17.1571 7.87827 18 10 18Z"
                            fill="#e31e24"
                          />
                        </svg>{" "}
                      </label>
                      <input
                        id="id"
                        type="file"
                        multiple
                        onChange={handleImageChange}
                        className="Malte-pal-cls"
                      />
                      <div className="Not-overflowing">
                        <div className="overflowing-add-immgg">
                          {images.map((image, index) => (
                            <div className="sab-img-ka-div" key={index}>
                              <img
                                src={URL.createObjectURL(image)}
                                alt={`preview-${index}`}
                                className="add-kiya-huva-pic"
                              />
                              <button
                                type="button"
                                className="Btn-dada-delet"
                                onClick={() => handimgleDelete(index)}>
                                <svg
                                  className="Ma-svg-top"
                                  width="14"
                                  height="14"
                                  viewBox="0 0 14 14"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg">
                                  <g clip-path="url(#clip0_25_3172)">
                                    <path
                                      d="M7.0014 6.17516L9.8889 3.28766L10.7137 4.11249L7.82623 6.99999L10.7137 9.88749L9.8889 10.7123L7.0014 7.82483L4.1139 10.7123L3.28906 9.88749L6.17656 6.99999L3.28906 4.11249L4.1139 3.28766L7.0014 6.17516Z"
                                      fill="#211B24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_25_3172">
                                      <rect
                                        width="14"
                                        height="14"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="Upload_btnn mt-4">
                    <button type="submit" className="Btn-Register-karo">
                      Add Product
                    </button>
                  </div>
                </form>
                <Backdrop
                  sx={{
                    color: "#fff",
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                  }}
                  open={loading}>
                  <span class="loader"></span>
                </Backdrop>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddProduct;
