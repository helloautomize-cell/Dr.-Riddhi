import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Dr. Riddhi D. Shah — Gynaecologist and laparoscopic surgeon, Borivali West, Mumbai";

export default async function OgImage() {
  const photo = await readFile(join(process.cwd(), "public/images/profile.webp"));
  const photoSrc = `data:image/webp;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FBF7F3",
          color: "#2B1E24",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: 64,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 99,
                background: "#B93A69",
              }}
            />
            <div style={{ fontSize: 28, color: "#6B5A62", letterSpacing: 2 }}>
              MUMBAI GASTRO-LIVER AND GYNAEC CENTRE
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 30, color: "#B93A69" }}>
              Gynaecologist · Laparoscopic surgeon · Borivali West
            </div>
            <div style={{ fontSize: 84, fontWeight: 800, color: "#5E2A2C", lineHeight: 1.05 }}>
              Dr. Riddhi D. Shah
            </div>
            <div style={{ fontSize: 34, color: "#6B5A62" }}>
              Women&apos;s health, understood.
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 25, color: "#6B5A62" }}>
            <div>Mon–Fri · Borivali West · Kandivali West</div>
            <div>Emergency: call 108 or 112</div>
          </div>
        </div>
        <div style={{ width: 330, height: "100%", display: "flex", background: "#EDBCCD" }}>
          <img
            src={photoSrc}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 12%" }}
          />
        </div>
      </div>
    ),
    size
  );
}
