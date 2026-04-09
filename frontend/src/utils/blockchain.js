import Web3 from "web3";
import Election from "../abis/Election.json";

let web3;
let contract;
let accounts;

export const loadBlockchain = async () => {
  web3 = new Web3("http://127.0.0.1:8545"); // ganache CLI

  accounts = await web3.eth.getAccounts();

  const networkId = await web3.eth.net.getId();
  const deployedNetwork = Election.networks[networkId];

  if (!deployedNetwork) {
    alert("Contract not deployed on this network");
    return;
  }

  contract = new web3.eth.Contract(
    Election.abi,
    deployedNetwork.address
  );

  return { web3, contract, accounts };
};

export const getCandidates = async () => {
  const { contract } = await loadBlockchain();

  const count = await contract.methods.candidateCount().call();

  const candidates = [];

  for (let i = 0; i < count; i++) {
    const c = await contract.methods.candidates(i).call();

    candidates.push({
      id: i + 1,
      name: c.name,
      voteCount: c.voteCount,
    });
  }

  return candidates;
};