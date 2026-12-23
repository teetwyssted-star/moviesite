"use client";

import { Html5Qrcode } from "html5-qrcode";
import { useState, useRef } from "react";
import { Camera } from "lucide-react";
import { useRouter } from "next/navigation";

export const QRScanner = () => {
    const router = useRouter();
    const hasScanned = useRef(false);
    const scannerRef = useRef<Html5Qrcode|null>(null);
    const [error, setError] = useState("");
    const [isScanning, setIsScanning] = useState(false);

    const startScanner = async () => {
        if(scannerRef.current) return;
        setError("");

        const scanner = new Html5Qrcode("qr-reader");
        scannerRef.current = scanner;

        try {
            await scanner.start(
                {facingMode: "environment"}, 
                {fps: 10},
                 async (decodedText) => {
                    if (hasScanned.current) return;
                    
                    hasScanned.current = true;

                    await scanner.stop();
                    scanner.clear()

                    router.push(`/scan/${encodeURIComponent(decodedText)}`)
                },
                () => {}
            );
            setIsScanning(true)
        } catch{
            scannerRef.current = null;
            setError("Unable to access camera.")
        }
    };
    return (
        <div>
            <div id="qr-reader"/>
            {error && <p>{error}</p>}
            <button
            onClick={startScanner}
            disabled={isScanning}
            >
                <Camera/>
                Enable camera
            </button>
        </div>
    )
}