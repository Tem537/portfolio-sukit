"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

interface ProjectContentProps {
  content: string;
}

export function ProjectContent({ content }: ProjectContentProps) {
  const trimmed = content.trim();

  // ใส่ HTML มา → แสดงเป็น HTML เก็บการขึ้นบรรทัดเหมือนที่ใส่มา
  if (trimmed.startsWith("<")) {
    return (
      <div
        className="text-[15px] leading-[1.75] whitespace-pre-line [&_h1]:text-[1.25rem] [&_h1]:font-bold [&_h1]:mb-2 [&_h1]:mt-6 [&_h1:first-child]:mt-0 [&_h2]:text-[1.1rem] [&_h2]:font-bold [&_h2]:mb-2 [&_h2]:mt-5 [&_h3]:text-[1rem] [&_h3]:font-semibold [&_h3]:mb-1 [&_h3]:mt-4 [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:pl-5 [&_ul]:list-disc [&_ol]:mb-3 [&_ol]:pl-5 [&_ol]:list-decimal [&_li]:mb-0.5 [&_table]:w-full [&_table]:my-4 [&_th]:p-2 [&_th]:text-left [&_th]:font-semibold [&_th]:border [&_th]:border-border [&_td]:p-2 [&_td]:border [&_td]:border-border"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  // ใส่ข้อความ/ Markdown มา → ขึ้นบรรทัดเดียว = แสดงบรรทัดเดียว (remark-breaks)
  return (
    <div className="text-[15px] leading-[1.75]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-[1.25rem] font-bold mb-2 mt-6 first:mt-0">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-[1.1rem] font-bold mb-2 mt-5">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-[1rem] font-semibold mb-1 mt-4">{children}</h3>
          ),
          p: ({ children }) => <p className="mb-3">{children}</p>,
          br: () => <br />,
          ul: ({ children }) => <ul className="mb-3 pl-5 list-disc">{children}</ul>,
          ol: ({ children }) => <ol className="mb-3 pl-5 list-decimal">{children}</ol>,
          li: ({ children }) => <li className="mb-0.5">{children}</li>,
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto">
              <table className="w-full border border-border border-collapse">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-muted/40">{children}</thead>,
          tbody: ({ children }) => <tbody>{children}</tbody>,
          tr: ({ children }) => <tr className="border-b border-border">{children}</tr>,
          th: ({ children }) => (
            <th className="p-2 text-left font-semibold border border-border">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="p-2 text-left border border-border">{children}</td>
          ),
          strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
