"use client";

import { useState } from "react";
import { isAddress, parseEther } from "viem";
import { useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export const Transfer = () => {
  const [amount, setAmount] = useState("");
  const [toAddress, setToAddress] = useState("");

  const { writeContractAsync, isMining, isPending } = useScaffoldWriteContract({ contractName: "ERC20_Token" });

  const wrongInput = () => {
    if (!isAddress(toAddress)) {
      alert("Invalid address");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      alert("Invalid amount");
      return;
    }
  };

  const handleTransfer = async () => {
    try {
      wrongInput();

      await writeContractAsync({
        functionName: "transfer",
        args: [toAddress, parseEther(amount)],
      });
      alert("Transfer success ✅");

      setAmount("");
      setToAddress("");
    } catch (e) {
      console.error("transfer failed", e);
      alert("Transfer failed ❌");
    }
  };

  return (
    <>
      <input
        type="text"
        placeholder="transfer to: (0x...)"
        className="input input-bordered w-2/3 font-mono text-black text-center"
        value={toAddress}
        onChange={e => setToAddress(e.target.value)}
      />

      <input
        type="number"
        placeholder="amount (FIR)"
        className="input input-bordered w-1/3 font-mono text-black text-center"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <div>
        <button
          onClick={handleTransfer}
          className="btn btn-primary px-8 shadow-md active:scale-95"
          disabled={isPending || isMining}
        >
          {isPending || isMining ? "Processing..." : "Transfer"}
        </button>
      </div>
    </>
  );
};
