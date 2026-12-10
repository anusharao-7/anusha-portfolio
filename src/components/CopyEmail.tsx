import { useState } from "react";

type CopyEmailProps = {
  email: string;
};

function CopyEmail({ email }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
  <button className="copy-email" type="button" onClick={handleCopy}>      
  {copied ? "Email copied!" : email}
    </button>
  );
}

export default CopyEmail;