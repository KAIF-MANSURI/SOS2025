import React, { useState, useContext, useEffect } from "react";
import "./EditCategory.css";
import Modal from "react-bootstrap/Modal";
import { useFormik } from "formik";
import { AddCategorySchemas } from "../../Schemas/index";
import camera from "../../assets/images/camera.png";
import Profile from "../../assets/images/profile.png";
import { useNavigate } from "react-router-dom";
import axios from "../../Components/Common/Api/index";
import { toast } from "react-toastify";
import { Backdrop, CircularProgress } from "@mui/material";
import { GlobalContext } from "../../../GlobalContext";

const initialValues = {
  CategoryName: "",
};
const EditCategory = ({ show, onHide, GetUserdata }) => {
  const token = JSON.parse(localStorage.getItem("login"));
  const [Image, setImage] = useState({ img: "" });
  const [data, setData] = useState("");
  const [loading, setloading] = useState(false);
  const { catid } = useContext(GlobalContext);
  console.log(catid);
  const ImgApi = async (file) => {
    setloading(true);
    const formdata = new FormData();
    formdata.append("File[]", file);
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
      axios(config)
        .then((response) => {
          if (response.data.status == "failed") {
            toast.error(response.data.message, {
              position: "top-right",
              // theme: "colored",
            });
          } else if (response.data.status == "success") {
            toast.success(response.data.message, {
              position: "top-right",
              // theme: "colored",
            });
          }
          setloading(false);
          setData(response.data);
          console.log(response.data);
        })
        .catch((error) => {
          setloading(false);
          console.log(error);
        });
    } catch (error) {
      setloading(false);
      console.log(error);
    }
  };
  const onSubmit = async (values, { resetForm }) => {
    setloading(true);
    try {
      const res = await axios.post(
        `edit-category`,
        {
          Name: values.CategoryName,
          CatImage: data.data[0],
          CatId: catid.Id,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token.data.data.Token}`,
          },
        }
      );
      if (res.data.status == "failed") {
        toast.error(res.data.message, {
          position: "top-right",
          // theme: "colored",
        });
      } else if (res.data.status == "success") {
        toast.success(res.data.message, {
          position: "top-right",
          // theme: "colored",
        });
        resetForm();
        onHide();
        GetUserdata();
      }
      setloading(false);
      console.log(res);
    } catch (error) {
      setloading(false);
      console.log(error);
    }
  };
  useEffect(() => {
    setFieldValue("CategoryName", catid.Name);
    setImage({ img: catid.CatImage });
  }, [catid]);
  const {
    values,
    handleBlur,
    handleChange,
    touched,
    handleSubmit,
    setFieldValue,
    errors,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: AddCategorySchemas,
    onSubmit,
  });

  return (
    <Modal show={show} onHide={onHide} size="md" centered>
      <div className="Title_and_Close_btnn">
        <div className="Span_modal_tile_divv">
          {" "}
          <span className="Span_modal_tile">EDIT CATEGORY</span>
        </div>
        <Modal.Header
          closeButton
          style={{
            border: "none",
            color: "white",
          }}></Modal.Header>
      </div>
      <form
        style={{
          padding: "1.5rem",
          alignItems: "center",
        }}
        onSubmit={handleSubmit}>
        <div className="Image_mainn_edit mt-5">
          <div className="Ht-ml-for-imput">
            <label className="" htmlFor="mal">
              <img src={Profile} alt="" className="pic-on-add" />
              <div className="SandIcon-addeting-div">
                <img className="Cemara-te-img" src={camera} alt="" />
              </div>
            </label>

            <input
              id="mal"
              type="file"
              onChange={(e) => {
                setImage({ img: URL.createObjectURL(e.target.files[0]) });
                ImgApi(e.target.files[0]);
              }}
              className="Malte-pal-cls mt-3"
            />
            <img
              src={Image.img ? Image.img : Profile}
              width="100px"
              height="100px"
              className="add-kiya-muja"
            />
          </div>
        </div>
        <div className="Email_span_divv_ppx mt-5">
          <div className="Title_modal_divv">
            <span className="All_name_tags">Category Name</span>
          </div>
        </div>
        <div className="full-name-bug-div">
          <div className="text-boxx-fullname mt-2">
            <input
              className="i-t-a-host-itm"
              type="text"
              placeholder="Category"
              name="CategoryName"
              value={values.CategoryName}
              onBlur={handleBlur}
              onChange={handleChange}
            />
          </div>
          {errors.CategoryName && touched.CategoryName ? (
            <p className="mastu-to-eroor">{errors.CategoryName} </p>
          ) : null}
        </div>
        <div className="Submi-btnn-pxx-cg">
          <button type="submit" className="Register-btn">
            Update
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditCategory;
