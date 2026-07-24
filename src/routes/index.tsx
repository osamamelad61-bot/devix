import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DevTools Arabic — أفضل أدوات المطور العربي" },
      {
        name: "description",
        content:
          "مجموعة أدوات مطوّرين مجانية باللغة العربية: تنسيق JSON، توليد UUID، كلمات مرور، Base64، Regex، وأكثر — تعمل داخل المتصفح.",
      },
      { property: "og:title", content: "DevTools Arabic" },
      { property: "og:description", content: "أدوات مطوّرين عربية سريعة وآمنة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/devtools-arabic/index.html");
  }, []);
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0e1a", color: "#e6ebf5", fontFamily: "sans-serif" }}>
      <p>جارٍ التحويل إلى DevTools Arabic...</p>
    </div>
  );
}
