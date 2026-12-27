"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function MkashStart() {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="agree">
      <label htmlFor="mkAgree">
        <input type="checkbox" id="mkAgree" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />{" "}
        I have read the disclosures and agree to Mkash&apos;s terms and conditions.
      </label>
      <button className="btn primary" type="button" disabled={!agreed} onClick={() => router.push("/check")}>
        Start my application
      </button>
    </div>
  );
}
