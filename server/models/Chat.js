import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    default: "New Chat"
  },
  messages: [
    {
      isImage: {
        type: Boolean,
        default: false
      },
      isPublished: {
        type: Boolean,
        default: false
      },
      role: {
        type: String,
        enum: ['user', 'assistant'],
        required: true
      },
      content: {
        type: String,
        required: true
      },
      timestamp: {
        type: Number,
        default: Date.now
      },
    }
  ]
}, { timestamps: true });

const Chat = mongoose.model('Chat', ChatSchema);
export default Chat;