/*
ERC20 Token Dashboard
做一个自己的虚拟代币银行+转账系统
可以查询余额，转账，看到交易状态，前端错误提示，加载状态
*/

import { expect } from "chai";
import { parseEther } from "ethers";
import { ethers } from "hardhat";

describe("ERC20_Token", function () {
  async function ERC20_deploy() {
    const [owner, addr1, addr2] = await ethers.getSigners();
    const FIR = await ethers.getContractFactory("ERC20_Token");
    const fir = await FIR.deploy();

    return { fir, owner, addr1, addr2 };
  }

  describe("mint", function () {
    it("should be revert if not owner", async function () {
      const { fir, addr1 } = await ERC20_deploy();
      await expect(fir.connect(addr1).mint(addr1.address, parseEther("0.01"))).to.be.revertedWithCustomError(
        fir,
        "OwnableUnauthorizedAccount",
      );
    });

    it("should be mint correctly", async function () {
      const { fir, owner } = await ERC20_deploy();
      const origin = parseEther("1");
      await fir.mint(owner.address, parseEther("0.01"));
      expect(await fir.totalSupply()).to.equal(parseEther("0.01") + origin);
    });

    it("should be emit correctly", async function () {
      const { fir, owner } = await ERC20_deploy();
      const amount = parseEther("0.01");
      const address = owner.address;
      await expect(fir.mint(address, amount)).to.emit(fir, "Transfer").withArgs(ethers.ZeroAddress, address, amount);
    });
  });

  describe("transfer", function () {
    it("should be revert if not enough token", async function () {
      const { fir, owner, addr1 } = await ERC20_deploy();
      await expect(fir.connect(addr1).transfer(owner.address, parseEther("0.01"))).to.be.revertedWithCustomError(
        fir,
        "ERC20InsufficientBalance",
      );
    });

    it("should be transfer correctly", async function () {
      const { fir, owner, addr1 } = await ERC20_deploy();
      const amount = parseEther("0.1");
      await fir.transfer(addr1.address, amount);

      expect(await fir.totalSupply()).to.equal(parseEther("1"));
      expect(await fir.balanceOf(addr1.address)).to.equal(amount);
      expect(await fir.balanceOf(owner.address)).to.equal(parseEther("1") - amount);
    });

    it("should be emit correctly", async function () {
      const { fir, owner, addr1 } = await ERC20_deploy();
      const amount = parseEther("0.01");
      await expect(fir.transfer(addr1.address, amount))
        .to.emit(fir, "Transfer")
        .withArgs(owner.address, addr1.address, amount);
    });
  });

  describe("burn", function () {
    it("should be burn correctly", async function () {
      const { fir, owner } = await ERC20_deploy();
      await fir.burn(parseEther("0.01"));
      expect(await fir.balanceOf(owner.address)).to.equal(parseEther("1") - parseEther("0.01"));
    });

    it("should be emit correctly", async function () {
      const { fir, owner } = await ERC20_deploy();
      const amount = parseEther("0.01");
      await expect(fir.burn(amount)).to.emit(fir, "Transfer").withArgs(owner.address, ethers.ZeroAddress, amount);
    });
  });
});
