module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 8545,        // CLI Ganache port
      network_id: "*",   // ✅ accept any network
    },
  },

  compilers: {
    solc: {
      version: "0.8.21",
    },
  },
};