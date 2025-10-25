import { useState, useRef, useEffect } from "react";
import chat_toilimage from "../assets/images/chat_toilimage.svg";
import chat_hi from "../assets/images/chat_hi.svg";
import PropTypes from "prop-types";
import rantlyChatIcon from "../assets/images/rantlychat-icon.png";
import userChatIcon from "../assets/images/userchat-icon.png";
import { Box, Typography, List, ListItem, useTheme } from "@mui/material";
import ResponsiveBox from "./ResponsiveBox";
import { chatApi } from "../services/api";
import orange_round_white_bg from "../assets/images/orange_round_white_bg.png";
import orange_round from "../assets/images/orange_round.png";
import hi_image from "../assets/images/hi_image.png";
import hi_white_bg from "../assets/images/hi_white_bg.png";
import { Dialog } from "primereact/dialog";
// import messageBackgroundLight from "../assets/images/message-background-light.png";
import whiteChatBox from "../assets/images/white-chatbox.png";
import DarkChatBox from "../assets/images/dark-chatbox.png";
import { postApi } from "../services/axioscall";
import { paymentApi } from "../services/apiCall";
import { toast } from "react-toastify";
const Chat = ({ user, resetChat, messages, setMessages, username, email }) => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null); // Ref for the chat container
  const [visible, setVisible] = useState(false);
  const loginType = JSON.parse(sessionStorage.getItem("userData"))?.type;
  const [paymentInfo, setPaymentInfo] = useState(null);

  const packages = [
    { name: "Basic", amount: 50000 },
    { name: "Advanced", amount: 100000 },
    { name: "Premium", amount: 200000 },
  ];

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      // Check if the user is near the bottom before auto-scrolling
      const isAtBottom =
        container.scrollHeight - container.scrollTop <=
        container.clientHeight + 50;

      if (isAtBottom) {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [messages]);

  useEffect(() => {
    if (resetChat) {
      setInput("");
    }
  }, [resetChat]);
  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };
  const handleSubmit = async (paymentDetails) => {
    // e.preventDefault();

    try {
      const payload = {
        paymentId: paymentDetails?.paymentId,
        packageName: paymentDetails?.packageName,
        amount: paymentDetails?.amount,
        userName: paymentDetails?.userName,
        userEmail: paymentDetails?.userEmail,
        type: loginType,
      };
      const response = await postApi(paymentApi.savePayment, payload);

      if (response) {
        toast.success(response?.message);
      } else {
        // toast.error(response?.error);
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.error);
    }
  };

  const handlePayment = async (packageName, amount) => {
    const res = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );
    if (!res) {
      alert("Razorpay SDK failed to load. Check your internet connection.");
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: amount,
      currency: "INR",
      name: "GBS",
      description: `Payment for ${packageName} package`,
      handler: function (response) {
        const paymentDetails = {
          paymentId: response?.razorpay_payment_id,
          packageName,
          amount,
          userName: user?.displayName || username || email,
          userEmail: user?.email,
        };
        console.log("paymentDetails", paymentDetails);
        setPaymentInfo(paymentDetails);

        alert(
          `✅ Payment Successful!\nPayment ID: ${response.razorpay_payment_id}`
        );
        handleSubmit(paymentDetails);
        setVisible(false);
      },
      modal: {
        ondismiss: function () {
          alert(" Payment popup closed.");
        },
      },
      prefill: {
        name: user?.displayName || "Test User",
        email: "test@example.com",
        contact: "7593942750",
      },
      theme: {
        color: "#008ecc",
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", function (response) {
      console.error(" Payment Failed:", response);
      alert(" Payment Failed!\nReason: " + response.error.description);
    });

    rzp.open();
  };

  const handleSendMessage = async (message) => {
    if (!message && !input) {
      return;
    }
    const userMessage = {
      text: message || input,
      user: user?.displayName || username,
    };

    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInput("");

    setLoading(true);
    try {
      const chatId = localStorage.getItem("chatId");

      const chatHistory = messages.map((msg) => ({
        user: msg.user === "Rantly" ? undefined : msg.text,
        bot: msg.user === "Rantly" ? msg.text : undefined,
      }));

      chatHistory.push({ user: userMessage.text });

      const response = await chatApi({
        history: chatHistory.filter((msg) => msg.user !== undefined),
        approach: "rrr",
        overrides: {
          semanticRanker: true,
          semantic_captions: false,
          top: 3,
        },
        chatId,
        type: loginType,
      });
      if (response.limit_exceeded === true) {
        handlePayment();
        setVisible(true);
        return;
      }
      // const botMessage = { user: "Rantly", text: response?.answer };
      const botMessage = { user: "Rantly", text: response?.answer };

      setMessages((prevMessages) => [...prevMessages, botMessage]);
    } catch (err) {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          user: "Rantly",
          text: "Error: Could not get a response due to: " + err,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <List
        ref={messagesContainerRef}
      // sx={{ height: "500px", overflowY: "auto" }}
      >
        {messages.length === 0 ? (
          <Box sx={{ textAlign: "center" }}>
            <div className="chat-section"></div>
            <div className="chat-contents mt-5">
              <div className="row ">
                <div className="col-lg-8 ml-5">
                  <div className="chat-toilimage">
                    <img
                      src={orange_round}
                      className="toilimg-dark"
                      alt="chat_toilimage"
                    />
                    <img
                      src={orange_round_white_bg}
                      className="toilimg-light"
                      alt="chat_toilimage"
                    />
                  </div>
                </div>
                <div className="col-lg-4 d-flex flex-column align-items-center justify-content-start">
                  <div className="d-flex">
                    <div className="chat-hi-image">
                      <img
                        src={hi_image}
                        className="hiimg-dark"
                        alt="chat_hi"
                      />
                      <img
                        src={hi_white_bg}
                        className="hiimg-light w-2/3"
                        alt="chat_hi"
                      />
                    </div>
                    {/* <div className="chat-heading">Buddy!</div> */}
                  </div>
                </div>
              </div>
            </div>
          </Box>
        ) : (
          messages.map((msg, index) => (
            <div className={messages?.length ? "chat-background" : ""}>
              <ListItem
                key={index}
                sx={{
                  display: "flex",

                  justifyContent:
                    msg.user === (user?.displayName || username)
                      ? "flex-end"
                      : "flex-start",
                  py: 1,
                }}
              >
                {msg.user !== (user?.displayName || username) && (
                  <Box sx={{ mr: 1 }}>
                    <img
                      src={
                        msg.user === "Rantly" ? rantlyChatIcon : userChatIcon
                      }
                      alt={`${msg.user}-avatar`}
                      style={{
                        width: "30px",
                        height: "29px",
                        borderRadius: "50%",
                      }}
                    />
                  </Box>
                )}

                <Box
                  className="chat-message-box"
                  sx={{
                    p: 1.5,
                    borderRadius: "12px",
                    backgroundImage: `url(${whiteChatBox})`,
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                    color: "black",
                    maxWidth: "70%",
                    wordWrap: "break-word",
                  }}
                >
                  {msg.user !== (user?.displayName || username) && (
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: "bold", mb: 0.5, color: "inherit" }}
                    >
                      {msg.user}
                    </Typography>
                  )}
                  <Typography variant="body2" sx={{ color: "inherit" }}>
                    {msg.text}
                  </Typography>
                </Box>

                {msg.user === (user?.displayName || username) && (
                  <Box sx={{ ml: 1 }}>
                    <img
                      src={userChatIcon}
                      alt="user-avatar"
                      style={{
                        width: "30px",
                        height: "29px",
                        borderRadius: "50%",
                      }}
                    />
                  </Box>
                )}
              </ListItem>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </List>
      <Dialog
        header={
          <div className="text-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Choose Your Perfect Plan
            </h2>
            <p className="text-gray-500 text-sm mt-1">Select the plan that best fits your needs</p>
          </div>
        }
        visible={visible}
        style={{ width: "75vw", maxWidth: "1100px" }}
        className="pricing-dialog"
        onHide={() => {
          if (!visible) return;
          setVisible(false);
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          {packages.map((pkg, index) => {
            const isPopular = index === 1;
            const isPremium = index === 2;

            return (
              <div
                key={pkg.name}
                className={`
            relative rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-2
            ${isPopular
                    ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-2xl scale-105 md:scale-110'
                    : 'bg-white border-2 border-gray-200 hover:border-purple-300 hover:shadow-xl'
                  }
          `}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className={`flex justify-center mb-4 ${isPopular ? 'mt-4' : ''}`}>
                  <div className={`
              w-16 h-16 rounded-full flex items-center justify-center
              ${isPopular
                      ? 'bg-white/20 backdrop-blur'
                      : 'bg-gradient-to-br from-purple-100 to-blue-100'
                    }
            `}>
                    {index === 0 && (
                      <svg className={`w-8 h-8 ${isPopular ? 'text-white' : 'text-purple-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    )}
                    {index === 1 && (
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                    {index === 2 && (
                      <svg className={`w-8 h-8 ${isPopular ? 'text-white' : 'text-purple-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    )}
                  </div>
                </div>

                <h3 className={`
            text-center text-xl font-bold mb-2
            ${isPopular ? 'text-white' : 'text-gray-800'}
          `}>
                  {pkg.name}
                </h3>

                <p className={`
            text-center text-sm mb-6
            ${isPopular ? 'text-white/90' : 'text-gray-500'}
          `}>
                  {index === 0 && 'Perfect for individuals'}
                  {index === 1 && 'Best for growing teams'}
                  {index === 2 && 'Advanced enterprise features'}
                </p>

                <div className="text-center mb-6">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className={`text-2xl font-medium ${isPopular ? 'text-white/90' : 'text-gray-600'}`}>₹</span>
                    <span className={`text-5xl font-bold ${isPopular ? 'text-white' : 'text-gray-900'}`}>
                      {Math.floor(pkg.amount / 100)}
                    </span>
                    <span className={`text-sm ${isPopular ? 'text-white/90' : 'text-gray-500'}`}>/month</span>
                  </div>
                  {pkg.amount % 100 !== 0 && (
                    <span className={`text-xs ${isPopular ? 'text-white/80' : 'text-gray-400'}`}>
                      +{pkg.amount % 100} paise
                    </span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    { text: 'Unlimited consultations', all: true },
                    { text: '24/7 Support', all: index > 0 },
                    { text: 'Advanced Analytics', all: index > 0 },
                    { text: 'Custom Integrations', all: index > 1 },
                    { text: 'Dedicated Manager', all: index > 1 },
                  ].map((feature, idx) => (
                    feature.all && (
                      <li key={idx} className="flex items-center gap-3">
                        <svg
                          className={`w-5 h-5 flex-shrink-0 ${isPopular ? 'text-white' : 'text-green-500'
                            }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className={`text-sm ${isPopular ? 'text-white' : 'text-gray-600'}`}>
                          {feature.text}
                        </span>
                      </li>
                    )
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={() => handlePayment(pkg.name, pkg.amount)}
                  className={`
              w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform
              ${isPopular
                      ? 'bg-white text-purple-600 hover:bg-gray-100 shadow-lg hover:shadow-xl hover:scale-105'
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 hover:shadow-lg hover:scale-105'
                    }
            `}
                >
                  {isPopular ? 'Start Free Trial' : 'Get Started'}
                  <svg className="inline-block w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>

                {/* Guarantee */}
                {isPopular && (
                  <p className="text-center text-xs text-white/80 mt-4 flex items-center justify-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    30-day money-back guarantee
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 rounded-b-lg">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600 flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Need help choosing the right plan?
            </p>
            <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm hover:underline transition-colors">
              Contact Sales →
            </button>
          </div>
        </div>
      </Dialog>
      <Box sx={{ position: "relative", width: "100%", bottom: "-2rem" }}>
        <ResponsiveBox
          input={input}
          setInput={setInput}
          messages={messages}
          handleKeyPress={handleKeyPress}
          handleSendMessage={() => handleSendMessage()}
        />
      </Box>
    </Box>
  );
};

Chat.propTypes = {
  user: PropTypes.shape({
    displayName: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    uid: PropTypes.string.isRequired,
    email: PropTypes.string,
    photoURL: PropTypes.string,
  }).isRequired,
  resetChat: PropTypes.bool.isRequired,
  messages: PropTypes.array.isRequired,
  setMessages: PropTypes.func.isRequired,
};

export default Chat;
