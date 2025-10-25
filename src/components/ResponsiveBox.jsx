import PropTypes from "prop-types";
import { useState, useRef } from "react";
import "./chat.css";
import { Box } from "@mui/material";
import { InputText } from "primereact/inputtext";
import { IoMdSend } from "react-icons/io";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import EmojiPicker from "emoji-picker-react";

const ResponsiveBox = ({
  input,
  setInput,
  handleKeyPress,
  handleSendMessage,
  messages,
}) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const inputRef = useRef(null); // Reference for input field

  const inputClass = messages?.length > 0 ? "small-input" : "large-input";
  const sendIconClass =
    messages?.length > 0 ? "send-icon-small" : "send-icon-large";
  // Toggle Emoji Picker visibility
  const toggleEmojiPicker = () => {
    setShowEmojiPicker((prev) => !prev);
  };

  // Handle emoji selection and refocus input field
  const handleEmojiClick = (emojiObject) => {
    setInput((prevInput) => prevInput + emojiObject.emoji);
    setShowEmojiPicker(false); // Close the picker

    // Refocus input field after selecting an emoji
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 0);
  };

  return (
    <div className="div">
      <div className="input-box">
        <InputText
          ref={inputRef}
          type="text"
          className={`input-text ${inputClass}`}
          placeholder="Type..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        
        <div className="position-realtive">
        <IoMdSend
          className={`send-icon ${sendIconClass}`}
          onClick={handleSendMessage}
        />

        {messages?.length > 0 && (
          <MdOutlineEmojiEmotions
            className="emoji-icon"
            onClick={toggleEmojiPicker}
          />

        )}
        </div>
        
      </div>

      {showEmojiPicker && (
        <Box className="emoji-picker-container">
          <EmojiPicker onEmojiClick={handleEmojiClick} />
        </Box>
      )}
    </div>
  );
};

ResponsiveBox.propTypes = {
  input: PropTypes.string.isRequired,
  setInput: PropTypes.func.isRequired,
  handleKeyPress: PropTypes.func.isRequired,
  handleSendMessage: PropTypes.func.isRequired,
  messages: PropTypes.array.isRequired,
};

export default ResponsiveBox;
