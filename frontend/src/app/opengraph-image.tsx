import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Tharusha Sangeeth, full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/profile.jpg"), "base64");

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f7f7f7", color: "#111111" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 64px" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>Tharusha Sangeeth</div>
          <div style={{ fontSize: 36, marginTop: 28, color: "#3f3f3f" }}>Full-stack developer</div>
          <div style={{ fontSize: 28, marginTop: 14, color: "#666666" }}>Next.js, Node.js, PostgreSQL, Docker</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image does not run inside ImageResponse */}
        <img src={`data:image/jpeg;base64,${portrait}`} alt="" width={400} height={400} style={{ objectFit: "cover", borderRadius: 200, alignSelf: "center", marginRight: 72 }} />
      </div>
    ),
    size
  );
}
