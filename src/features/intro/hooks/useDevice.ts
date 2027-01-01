import { useEffect, useState } from "react";
import { deviceFor } from "@/features/intro/lib/deviceFor";

type Device = ReturnType<typeof deviceFor>;

export function useDevice() {
  const [device, setDevice] = useState<Device>();

  useEffect(() => {
    const updateDevice = () => {
      const touch = navigator.maxTouchPoints > 0;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const result = deviceFor(width, height, touch);
      setDevice(result);
    };
    updateDevice();
    window.addEventListener("resize", updateDevice);

    return () => {
      window.removeEventListener("resize", updateDevice);
    };
  }, []);
  return device;
}
