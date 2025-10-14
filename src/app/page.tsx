"use client";
import {
  IDKitWidget,
  VerificationLevel,
  ISuccessResult,
  // useSession,
} from "@worldcoin/idkit";
import { useState } from "react";
import { useMiniKit } from "@worldcoin/minikit-js/minikit-provider";

export default function Home() {
  const [isVerified, setIsVerified] = useState(false);
  const { isInstalled: isMiniApp } = useMiniKit();

  const handleVerify = async (proof: ISuccessResult) => {
    const res = await fetch("/api/verify", {
      // route to your backend will depend on implementation
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(proof),
    });
    if (!res.ok) {
      throw new Error("Verification failed."); // IDKit will display the error message to the user in the modal
    }
  };

  const onSuccess = () => {
    // This is where you should perform any actions after the modal is closed
    // Such as redirecting the user to a new page
    setIsVerified(true);
    // window.location.href = '/success'
  };

  // const { status, sessionURI, result, errorCode } = useSession({
  // 	app_id: 'app_staging_fb26847cc38d7ca8186f5aa65fe268f3',
  // 	action: 'verifyaction',
  // })

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-4xl sm:text-6xl font-bold text-center">
        Testing World ID OAuth
      </h1>{" "}
      <br />
      {isMiniApp ? (
        <p className="text-blue-500">MiniKit is installed</p>
      ) : (
        <IDKitWidget
          app_id="app_staging_fb26847cc38d7ca8186f5aa65fe268f3" // obtained from the Developer Portal
          action="verifyaction" // obtained from the Developer Portal
          onSuccess={onSuccess} // callback when the modal is closed
          handleVerify={handleVerify} // callback when the proof is received
          verification_level={VerificationLevel.Orb}
        >
          {({ open }) => (
            // This is the button that will open the IDKit modal
            <button onClick={open}>Verify with World ID</button>
          )}
        </IDKitWidget>
      )}
      {isVerified && <p className="text-green-500">You are verified!</p>}
    </div>
  );
}
