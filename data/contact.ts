import type { ContactMethod, LocalizedText } from "@/types";

type ContactCopy = {
  title: LocalizedText;
  introduction: LocalizedText;
  closeLabel: LocalizedText;
  copyLabel: LocalizedText;
  copiedEmail: LocalizedText;
  copiedValue: LocalizedText;
  copyUnavailable: LocalizedText;
  emptyState: LocalizedText;
  privacyNote: LocalizedText;
  letterKicker: LocalizedText;
};

export const contactCopy: ContactCopy = {
  title: { en: "Contact Me", zh: "联系我" },
  introduction: {
    en: "Whether you'd like to talk about technology, music, creative projects, or just say hello, I'd love to hear from you.",
    zh: "无论你想聊聊技术、音乐、创意项目，还是单纯打个招呼，我都很乐意收到你的来信。",
  },
  closeLabel: { en: "Close contact panel", zh: "关闭联系面板" },
  copyLabel: { en: "Copy", zh: "复制" },
  copiedEmail: { en: "Email copied", zh: "邮箱已复制" },
  copiedValue: { en: "Copied", zh: "已复制" },
  copyUnavailable: {
    en: "Copy is unavailable. Please select the text instead.",
    zh: "暂时无法复制，请手动选择文字。",
  },
  emptyState: {
    en: "Public contact details are still being confirmed.",
    zh: "公开联系方式仍在确认中。",
  },
  privacyNote: {
    en: "Please include a short note when you add me.",
    zh: "添加时请简单备注一下来意。",
  },
  letterKicker: {
    en: "A Note from the House",
    zh: "来自小屋的便签",
  },
};

export const contactMethods: ContactMethod[] = [
  {
    id: "research-email",
    type: "email",
    label: { en: "Technology & Research", zh: "技术与科研" },
    value: "rencheng@uvic.ca",
    href: "mailto:rencheng@uvic.ca",
    copyable: true,
  },
  {
    id: "email",
    type: "email",
    label: { en: "Music & Creative Projects", zh: "音乐与创意项目" },
    value: "renchengmusic@gmail.com",
    href: "mailto:renchengmusic@gmail.com",
    copyable: true,
  },
  {
    id: "wechat",
    type: "social",
    label: { en: "WeChat:", zh: "微信：" },
    value: "tony2016728",
    copyable: true,
  },
];
