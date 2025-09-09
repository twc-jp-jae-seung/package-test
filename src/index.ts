// 기본 유틸리티 함수들
export function add(a: number, b: number) {
  return a + b;
}

export function subtract(a: number, b: number) {
  return a - b;
}

export function multiply(a: number, b: number) {
  return a * b;
}

export function divide(a: number, b: number) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

// Proto 타입들 - 실제로 export되는 타입들만 선택적으로 export
export {
  Agent,
  ExternalAgent,
  CookieAgent,
  LoginAgentRequest,
  LoginAgentResponse,
  LogoutAgentRequest,
  LogoutAgentResponse,
  UpdateAgentRequest,
  UpdateAgentResponse,
  AgentPlanType,
} from './proto/agent';

export {
  LineMessage,
  LineMessageComposite,
  MultiGetAgentLineMessageCompositeRequest,
  MultiGetAgentLineMessageCompositeResponse,
} from './proto/lineMessage';

export {
  LineChannel,
  LineChannelBannerImagePathList,
  LineChannelPlan,
  LineChannelAgentJoin,
  LineChannelAgentJoinComposite,
  LineChannelAdminAgentInvite,
  LineChannelAdminAgentInviteComposite,
  LineChannelMessage,
  BubbleMessage,
  BubbleMessage_BubbleMessageDetail,
  LineChannelPlanType,
  LineChannelAuthType,
} from './proto/lineChannel';

export { ErrorResponse } from './proto/error';

export {
  PageViewEvent,
  CreatePageViewEventRequest,
  CreatePageViewEventResponse,
} from './proto/event';

export {
  AgentAiChatLog,
  MultiGetAgentAiChatLogRequest,
  MultiGetAgentAiChatLogResponse,
} from './proto/ai';

export {
  FileUploadRequest,
  FileUploadResponse,
  VideoFileUploadRequest,
  VideoFileUploadResponse,
} from './proto/fileUpload';
