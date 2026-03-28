"use client";

import { useState } from "react";
import { isAddress, parseEther } from "viem";
import { useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export const Write = () => {
  const [amount, setAmount] = useState("");
  const [toAddress, setToAddress] = useState("");

  const { writeContractAsync, isMining, isPending } = useScaffoldWriteContract({ contractName: "ERC20_Token" });

  const handle = async (actionName: "transfer" | "burn" | "mint") => {
    try {
      if ((actionName === "transfer" || actionName === "mint") && !isAddress(toAddress)) {
        alert("Invalid address");
        return;
      }

      if (!amount || Number(amount) <= 0) {
        alert("Invalid amount");
        return;
      }

      if (actionName === "transfer") {
        await writeContractAsync({
          functionName: "transfer",
          args: [toAddress, parseEther(amount)],
        });
      }

      if (actionName === "mint") {
        await writeContractAsync({
          functionName: "mint",
          args: [toAddress, parseEther(amount)],
        });
      }

      if (actionName === "burn") {
        await writeContractAsync({
          functionName: "burn",
          args: [parseEther(amount)],
        });
      }

      alert(`${actionName} success ✅`);

      setAmount("");
      setToAddress("");
    } catch (e) {
      console.error(`${actionName} failed`, e);
      alert(`${actionName} failed ❌`);
    }
  };

  return (
    <>
      <input
        type="text"
        placeholder="address (0x...)"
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

      <div className="flex gap-x-6">
        <button
          onClick={() => handle("transfer")}
          className="btn btn-primary px-8 shadow-md active:scale-95"
          disabled={isPending || isMining}
        >
          {isPending || isMining ? "Processing..." : "Transfer"}
        </button>

        <button
          onClick={() => handle("mint")}
          className="btn btn-primary px-8 shadow-md active:scale-95"
          disabled={isPending || isMining}
        >
          {isPending || isMining ? "Processing..." : "Mint"}
        </button>

        <button
          onClick={() => handle("burn")}
          className="btn btn-primary px-8 shadow-md active:scale-95"
          disabled={isPending || isMining}
        >
          {isPending || isMining ? "Processing..." : "Burn"}
        </button>
      </div>
    </>
  );
};
