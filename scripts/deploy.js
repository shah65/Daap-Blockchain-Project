import  hre from "hardhat";

async function main() {
  console.log("Deploying Upload contract...");
  
  const Upload = await hre.ethers.getContractFactory("Upload");
  const upload = await Upload.deploy();
  
  await upload.waitForDeployment();
  const address = await upload.getAddress();
  
  console.log("✅ Upload contract deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
