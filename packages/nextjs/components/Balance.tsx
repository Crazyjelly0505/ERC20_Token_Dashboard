"use client";

import { formatEther } from "viem";
import { useAccount } from "wagmi";
import { useScaffoldReadContract } from "~~/hooks/scaffold-eth";

export const Balance = () => {
  const { address, isConnected } = useAccount();

  const { data: balance, isLoading } = useScaffoldReadContract({
    contractName: "ERC20_Token",
    functionName: "balanceOf",
    args: [address],
    query: {
      enabled: isConnected && !!address,
      refetchInterval: 5000,
    },
  });

  if (!isConnected) {
    return (
      <div className="bg-indigo-200 rounded-2xl px-6 py-2">
        <span className="text-black">Please connect wallet</span>
      </div>
    );
  }

  return (
    <div className="bg-primary rounded-2xl px-6 py-2">
      <div className="text-sm text-black font-momo font-semibold">
        {isLoading ? "Loading..." : `Balance: ${balance ? formatEther(balance) : "0"} FIR`}
      </div>
    </div>
  );
};
