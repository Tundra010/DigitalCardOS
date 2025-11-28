"use client";

import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { QRCodeSVG } from "qrcode.react";
import type { BuilderElement } from "./types";
import Image from "next/image";

interface PreviewPanelProps {
  elements: BuilderElement[];
}

const mapContainerStyle = {
  width: "100%",
  height: "200px",
};

export default function PreviewPanel({ elements }: PreviewPanelProps) {
  return (
    <div className="w-full bg-white border-t border-slate-200 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Live Preview</h3>
          <p className="text-sm text-slate-500">Rendered version of the public card.</p>
        </div>
        <div className="text-xs text-slate-400">{elements.length} blocks</div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 p-4 bg-slate-50">
          <div className="max-w-md mx-auto space-y-4">
            {elements.map((el) => (
              <PreviewBlock key={el.id} element={el} />
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 p-4 bg-gradient-to-br from-blue-50 to-indigo-50">
          <h4 className="text-sm font-semibold text-slate-800 mb-2">Sharing & QR</h4>
          <p className="text-xs text-slate-600 mb-4">Scan to open the live card.</p>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-lg border border-slate-200">
              <QRCodeSVG value="https://clientconnect.app/card/preview" size={120} />
            </div>
            <div className="space-y-1 text-sm text-slate-600">
              <p>Use the QR to test the experience on mobile.</p>
              <p className="text-xs text-slate-500">Customize URL under custom domains later.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewBlock({ element }: { element: BuilderElement }) {
  const common = element.styles || {};
  const alignClass =
    common.align === "center" ? "text-center" : common.align === "right" ? "text-right" : "text-left";

  if (element.type === "text") {
    return (
      <p
        className={`${alignClass} leading-relaxed`}
        style={{ fontSize: common.fontSize || 18, color: common.color || "#0f172a" }}
      >
        {element.content}
      </p>
    );
  }

  if (element.type === "image") {
    const radius = element.shape === "circle" ? "9999px" : element.shape === "square" ? "0px" : "12px";
    return (
      <Image
        src={element.url}
        alt="Card media"
        width={800}
        height={480}
        className="w-full object-cover"
        style={{ borderRadius: radius }}
      />
    );
  }

  if (element.type === "button") {
    return (
      <div className={alignClass}>
        <a
          href={element.href}
          className="inline-flex px-4 py-2 font-medium rounded-lg"
          style={{
            background: common.background || "#2563eb",
            color: common.color || "#ffffff",
          }}
        >
          {element.text}
        </a>
      </div>
    );
  }

  if (element.type === "video") {
    const isEmbed = element.url.includes("youtube.com") || element.url.includes("vimeo.com");
    return isEmbed ? (
      <div className="relative w-full overflow-hidden rounded-lg" style={{ paddingBottom: "56.25%" }}>
        <iframe
          src={element.url}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
          title="Video"
        />
      </div>
    ) : (
      <video
        src={element.url}
        controls
        autoPlay={element.autoplay}
        muted={element.mute}
        loop={element.loop}
        className="w-full rounded-lg"
      />
    );
  }

  if (element.type === "gallery") {
    return (
      <div className="grid grid-cols-2 gap-3">
        {element.images.map((src, idx) => (
          <Image key={idx} src={src} alt={`Gallery ${idx}`} width={400} height={200} className="w-full h-28 object-cover rounded-lg" />
        ))}
      </div>
    );
  }

  if (element.type === "map") {
    return <MapPreview lat={element.lat} lng={element.lng} address={element.address} />;
  }

  if (element.type === "qr") {
    return (
      <div className="flex justify-center">
        <QRCodeSVG value={element.value || "https://clientconnect.app"} size={140} />
      </div>
    );
  }

  if (element.type === "divider") {
    return <div className="w-full h-px bg-slate-200" style={{ background: common.background || "#e2e8f0" }} />;
  }

  if (element.type === "spacer") {
    return <div style={{ height: element.height || 16 }} />;
  }

  if (element.type === "social") {
    return (
      <div className="flex flex-wrap gap-3 justify-start">
        {element.links.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            className="px-3 py-2 rounded-full border border-slate-200 bg-white text-sm text-slate-700 hover:border-blue-300"
          >
            {link.label}
          </a>
        ))}
      </div>
    );
  }

  return null;
}

function MapPreview({ lat, lng, address }: { lat?: number; lng?: number; address: string }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    id: "google-map-builder",
  });

  if (!lat || !lng) {
    return (
      <div className="border border-slate-200 rounded-lg p-3 bg-white">
        <p className="text-sm text-slate-700">{address || "Add an address to preview the map."}</p>
      </div>
    );
  }

  if (!apiKey) {
    return (
      <div className="border border-slate-200 rounded-lg p-3 bg-white text-sm text-slate-700">
        Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to see the live map preview.
      </div>
    );
  }

  if (!isLoaded) {
    return <div className="h-48 w-full bg-slate-100 rounded-lg animate-pulse" />;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <GoogleMap mapContainerStyle={mapContainerStyle} center={{ lat, lng }} zoom={13} options={{ disableDefaultUI: true }}>
        <Marker position={{ lat, lng }} />
      </GoogleMap>
      <div className="p-2 text-xs text-slate-600 bg-white border-t border-slate-200">{address}</div>
    </div>
  );
}
