import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";
import { Contract } from "ethers";

const deployYourContract: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  await deploy("ERC20_Token", {
    from: deployer,
    args: [],
    log: true,
    autoMine: true,
  });

  // Get the deployed contract to interact with it after deploying.
  const ERC20_Token = await hre.ethers.getContract<Contract>("ERC20_Token", deployer);
  console.log("✅ 部署成功！合约地址:", await ERC20_Token.getAddress());
};

export default deployYourContract;

deployYourContract.tags = ["ERC20_Token"];
