import PropTypes from "prop-types";
import { Box } from "@mui/material";
import Chat from "../components/Chat";
import chatpage_light_background from "../assets/images/chatpage_light_background.png";
import { useEffect, useState } from "react";
import chat_background from "../assets/images/chat-background.svg";
import chatbackground_darkmode from "../assets/images/chat-background-darkmode.png";
import Header from "../components/header";
import extension_bg_dark from "../assets/images/extension-bg-dark.png";
import extension_bg_light from "../assets/images/extension-bg-light.png";
import "./dashboard.css";
import { useLocation, useNavigate } from "react-router";
import PreventBack from "./PreventDashboard";
const Dashboard = ({ user }) => {
  const location = useLocation();
  const { username, email } = location.state || {};
  const [resetChat, setResetChat] = useState(false);

  const [messages, setMessages] = useState([]);

  // const [isDarkMode, setDarkMode] = useState(
  //   JSON.parse(sessionStorage.getItem("darkMode"))
  // );

  // useEffect(() => {
  //   sessionStorage.setItem("darkMode", JSON.stringify(isDarkMode));
  // }, [isDarkMode]);

  const hasMessages = messages?.length > 0;

  return (
    <div
      className={!hasMessages ? "dashboard-wrapper" : "dashboard-extend"}
      style={{
        backgroundImage: messages.length
          ? `url(${extension_bg_light})`
          : `url(${chat_background})`,
        backgroundSize: messages.length ? "100% 100%" : "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: messages.length ? "100vh" : "",
        width: messages.length ? "100vw" : "",
      }}
    >
      <div className="header-wrapper p-3">
        <Header />
      </div>

      <div className="row m-0 main-content">
        <Box
          sx={{
            display: "flex",
            height: "100%",
            overflow: "hidden",
            paddingTop: 2,
          }}
        >
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
              padding: 2,
              height: "100%",
              overflow: "auto",
              transition: "width 0.3s",
            }}
          >
            <Box>
              <div
                className={hasMessages ? "chat-background" : "chatsection"}
                style={{
                  backgroundColor: hasMessages
                    ? "rgb(190 190 190 / 34%)"
                    : "transparent",
                  maxWidth: hasMessages ? "80%" : "",
                  height: hasMessages ? "521px" : "",
                  margin: "auto",
                  borderRadius: "10px",
                  padding: "10px",
                }}
              >
                <Chat
                  user={user}
                  resetChat={resetChat}
                  messages={messages}
                  setMessages={setMessages}
                  username={username}
                  email={email}
                />
              </div>
            </Box>
          </Box>
        </Box>
      </div>
    </div>
  );
};

Dashboard.propTypes = {
  user: PropTypes.shape({
    displayName: PropTypes.string.isRequired,
    uid: PropTypes.string.isRequired,
    email: PropTypes.string,
    photoURL: PropTypes.string,
  }).isRequired,
  setIsDarkMode: PropTypes.func.isRequired,
};

export default Dashboard;
