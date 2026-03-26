export interface Message {
  sender: "acm" | "user";
  text: string;
  delay: number;
}

export interface Template {
  emoji: string;
  text: string;
}
