// src/types/ai-react.d.ts
declare module 'ai/react' {
  export interface Message {
    id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    createdAt?: Date;
  }

  export interface UseChatOptions {
    api?: string;
    id?: string;
    initialMessages?: Message[];
    initialInput?: string;
    onResponse?: (response: Response) => void;
    onFinish?: (message: Message) => void;
    onError?: (error: Error) => void;
    headers?: Record<string, string> | Headers;
    body?: any;
  }

  export interface UseChatHelpers {
    messages: Message[];
    input: string;
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    setInput: (input: string) => void;
    setMessages: (messages: Message[]) => void;
    append: (message: Message) => void;
    reload: () => void;
    stop: () => void;
    isLoading: boolean;
    error: Error | undefined;
  }

  export function useChat(options?: UseChatOptions): UseChatHelpers;
}