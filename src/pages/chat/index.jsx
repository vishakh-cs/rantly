import React from "react";
import "./chat.css";
import Header from "../../components/header";
import chat_toilimage from "../../assets/images/chat_toilimage.svg";
import chat_hi from "../../assets/images/chat_hi.svg";
import { InputText } from "primereact/inputtext";
import { auth } from "../../Firebase";
import { useNavigate } from "react-router";
const Chat = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    auth
      .signOut()
      .then(() => {
        navigate("/");
        console.log("User signed out successfully");
      })
      .catch((error) => {
        console.error("Error signing out: ", error);
      });
  };
  return (
    <>
      <div className="chat-wrapper">
        <div className="pt-3">
          <Header />
        </div>
        {/* <div className="div">
          <button onClick={handleLogout}>Logout</button>
        </div> */}
        <div className="chat-contents mt-5">
          <div className="row justify-content-center">
            <div className="col-lg-8 d-flex justify-content-center ml-5">
              <div className="chat-toilimage">
                <img src={chat_toilimage} alt="chat_toilimage" />
              </div>
            </div>
            <div className="col-lg-4 d-flex flex-column align-items-center justify-content-start">
              <div className="d-flex">
                <div className="chat-hi-image">
                  <img src={chat_hi} alt="chat_hi" />
                </div>
                <div className="chat-heading">Buddy!</div>
              </div>
              <div className="input-box mt-5">
                <InputText
                  type="text"
                  // className="p-inputtext-lg"
                  className="input-text"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chat;
