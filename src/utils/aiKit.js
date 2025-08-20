import { ChatRole } from '@/utils/const.js';
import dayjs from 'dayjs';

const createUserMessage = ({ content, files }) => {
  return {
    content,
    files,
    role: ChatRole.User,
  };
};

const createAssistantMessage = content => {
  return {
    role: ChatRole.Assistant,
    content: content,
    createdDate: dayjs().format('YYYY-MM-DD HH:mm:ss'),
    finishReason: undefined,
  };
};

export { createUserMessage, createAssistantMessage };
