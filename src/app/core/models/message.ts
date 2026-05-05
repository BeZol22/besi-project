export interface Thread {
  id: string;
  teacherId: string;
  studentId: string;
  lastMessageAt: string;
  unreadForTeacher: number;
  unreadForStudent: number;
}

export interface Message {
  id: string;
  threadId: string;
  fromUserId: string;
  body: string;
  sentAt: string;
  blocked?: boolean;
}
